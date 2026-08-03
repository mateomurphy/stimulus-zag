import { Controller } from "@hotwired/stimulus"
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla"
import * as toast from "@zag-js/toast"

interface CreateOptions {
  title?: string
  description?: string
  type?: string
  duration?: number
  id?: string
}

/**
 * Headless toast notifications.
 *
 * Unlike the other components this is imperative and group-managed, so it does
 * not extend `ZagController`. Put the controller on the toast region and provide
 * a `<template>` for a single toast; stimulus-zag renders one per toast in the store.
 *
 * ```html
 * <div data-controller="zag-toast" data-zag-toast-placement-value="bottom-end">
 *   <template data-zag-toast-target="toastTemplate">
 *     <div data-part="root" class="... data-[state=closed]:opacity-0">
 *       <p data-part="title"></p>
 *       <p data-part="description"></p>
 *       <button data-part="close-trigger">×</button>
 *     </div>
 *   </template>
 * </div>
 * ```
 *
 * Create toasts by calling the controller (`success`, `error`, `create`, …) —
 * typically via a Stimulus outlet — or by dispatching a `zag-toast:create`
 * CustomEvent (whose `detail` is the toast options) **on the controller's
 * element**:
 *
 * ```js
 * const region = document.querySelector('[data-controller~="zag-toast"]')
 * region.dispatchEvent(new CustomEvent("zag-toast:create",
 *   { detail: { title: "Saved" } }))
 * ```
 */
export class ToastController extends Controller<HTMLElement> {
  static identifier = "zag-toast"

  static targets = ["toastTemplate"]

  static values = {
    placement: { type: String, default: "bottom-end" },
    max: { type: Number, default: 24 },
    gap: { type: Number, default: 16 },
    overlap: { type: Boolean, default: false },
    duration: { type: Number, default: 5000 },
  }

  declare readonly placementValue: string
  declare readonly maxValue: number
  declare readonly gapValue: number
  declare readonly overlapValue: boolean
  declare readonly durationValue: number

  declare readonly hasToastTemplateTarget: boolean
  declare readonly toastTemplateTarget: HTMLTemplateElement

  private store!: toast.Store
  private group!: VanillaMachine<any>
  private groupUnsub?: () => void
  private connected = false
  private createHandler = (event: Event) => {
    if (!this.connected) return
    this.create((event as CustomEvent).detail ?? {})
  }
  private readonly entries = new Map<
    string,
    { machine: VanillaMachine<any>; unsubscribe: () => void; element: HTMLElement }
  >()

  connect(): void {
    this.store = toast.createStore({
      placement: this.placementValue as toast.StoreProps["placement"],
      max: this.maxValue,
      gap: this.gapValue,
      overlap: this.overlapValue,
    })
    this.group = new VanillaMachine(toast.group.machine, () => ({
      id: this.element.id || `zag-toast-${this.placementValue}`,
      store: this.store,
    }))
    this.group.start()
    this.groupUnsub = this.group.subscribe(() => this.render())
    this.element.addEventListener("zag-toast:create", this.createHandler)
    this.connected = true
    this.render()
  }

  disconnect(): void {
    this.connected = false
    this.element.removeEventListener("zag-toast:create", this.createHandler)
    this.groupUnsub?.()
    this.entries.forEach((entry) => {
      entry.unsubscribe()
      entry.machine.stop()
      entry.element.remove()
    })
    this.entries.clear()
    this.group?.stop()
  }

  // ── Imperative API ────────────────────────────────────────────────────────

  create(options: CreateOptions): string {
    return this.store.create({ duration: this.durationValue, ...options })
  }

  success(options: CreateOptions): string {
    return this.create({ ...options, type: "success" })
  }

  error(options: CreateOptions): string {
    return this.create({ ...options, type: "error" })
  }

  info(options: CreateOptions): string {
    return this.create({ ...options, type: "info" })
  }

  warning(options: CreateOptions): string {
    return this.create({ ...options, type: "warning" })
  }

  /** Dismiss a toast (or all if no id). */
  dismiss(id?: string): void {
    this.store.dismiss(id)
  }

  get count(): number {
    return this.store.getCount()
  }

  // ── Rendering ───────────────────────────────────────────────────────────

  private inRender = false

  private render(): void {
    // Updating toast props re-measures height, which notifies the group and
    // re-enters render. Guard against that synchronous feedback loop.
    if (this.inRender) return
    this.inRender = true
    try {
      this.renderNow()
    } finally {
      this.inRender = false
    }
  }

  private renderNow(): void {
    const api = toast.group.connect(this.group.service, normalizeProps)
    spreadProps(this.element, api.getGroupProps(), "zag-toast-group")

    const toasts = api.getToasts()
    const ids = new Set(toasts.map((t) => String(t.id)))

    // Remove toasts that are gone.
    for (const [id, entry] of this.entries) {
      if (!ids.has(id)) {
        entry.unsubscribe()
        entry.machine.stop()
        entry.element.remove()
        this.entries.delete(id)
      }
    }

    // Create/refresh the rest.
    toasts.forEach((data, index) => {
      const id = String(data.id)
      let entry = this.entries.get(id)
      if (!entry) {
        const created = this.createEntry(id, index)
        if (!created) return
        this.entries.set(id, created)
        entry = created
      } else {
        entry.machine.updateProps(() => this.toastProps(id, index))
      }
      this.renderToast(entry)
    })
  }

  private createEntry(id: string, index: number) {
    if (!this.hasToastTemplateTarget) return null
    const element = this.toastTemplateTarget.content.firstElementChild!.cloneNode(
      true,
    ) as HTMLElement
    this.element.appendChild(element)
    const machine = new VanillaMachine(toast.machine, () => this.toastProps(id, index))
    machine.start()
    const entry = { machine, element, unsubscribe: () => {} }
    entry.unsubscribe = machine.subscribe(() => this.renderToast(entry))
    return entry
  }

  private toastProps(id: string, index: number): Record<string, unknown> {
    const data = toast.group
      .connect(this.group.service, normalizeProps)
      .getToasts()
      .find((t) => String(t.id) === id)
    return { ...data, index, parent: this.group.service }
  }

  private renderToast(entry: { machine: VanillaMachine<any>; element: HTMLElement }): void {
    const api = toast.connect(entry.machine.service, normalizeProps)
    this.spreadPart(entry.element, "root", api.getRootProps())
    const title = this.findPart(entry.element, "title")
    if (title) {
      // Zag's toast machine watches the root for childList/characterData
      // mutations to measure height; writing textContent replaces child nodes
      // and would notify the group, re-render, and loop. Only write on change.
      this.setText(title, String(api.title ?? ""))
      spreadProps(title, api.getTitleProps(), "zag-toast")
    }
    const description = this.findPart(entry.element, "description")
    if (description) {
      this.setText(description, String(api.description ?? ""))
      spreadProps(description, api.getDescriptionProps(), "zag-toast")
    }
    const close = this.findPart(entry.element, "close-trigger")
    if (close) spreadProps(close, api.getCloseTriggerProps(), "zag-toast")
    const action = this.findPart(entry.element, "action-trigger")
    if (action) spreadProps(action, api.getActionTriggerProps(), "zag-toast")
  }

  /** Write text only when it actually changes, to avoid spurious DOM mutations. */
  private setText(el: HTMLElement, text: string): void {
    if (el.textContent !== text) el.textContent = text
  }

  private spreadPart(root: HTMLElement, part: string, props: Record<string, unknown>): void {
    const el = this.findPart(root, part)
    if (el) spreadProps(el, props, "zag-toast")
  }

  private findPart(root: HTMLElement, part: string): HTMLElement | null {
    const selector = `[data-part="${part}"]`
    return root.matches(selector) ? root : root.querySelector<HTMLElement>(selector)
  }
}
