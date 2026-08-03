import * as signaturePad from "@zag-js/signature-pad"
import { ZagController, type PartsMap } from "../zag_controller"

type SignaturePadApi = signaturePad.Api

const SVG_NAMESPACE = "http://www.w3.org/2000/svg"

/**
 * Headless signature pad (draw with a pointer, capture as SVG paths).
 *
 * Committed strokes are dynamic, so you provide an `<template>` for a path and
 * stimulus-zag renders one per stroke inside the `segment` SVG.
 *
 * ```html
 * <div data-controller="zag-signature-pad" data-part="root">
 *   <label data-part="label">Signature</label>
 *   <div data-part="control">
 *     <svg data-part="segment"></svg>
 *     <div data-part="guide"></div>
 *   </div>
 *   <button data-part="clear-trigger">Clear</button>
 *   <input data-part="hidden-input" />
 *   <template data-zag-signature-pad-target="pathTemplate"><path data-part="segment-path" /></template>
 * </div>
 * ```
 *
 * Emits `zag-signature-pad:draw-end` with `detail` `{ paths }`.
 */
export class SignaturePadController extends ZagController<SignaturePadApi> {
  static identifier = "zag-signature-pad"

  static targets = ["pathTemplate"]

  static values = {
    paths: { type: Array, default: [] as string[] },
    name: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
  }

  declare readonly pathsValue: string[]
  declare readonly nameValue: string
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean

  declare readonly hasPathTemplateTarget: boolean
  declare readonly pathTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<SignaturePadApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    segment: (api) => api.getSegmentProps(),
    guide: (api) => api.getGuideProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
  }

  protected machine: signaturePad.Machine = signaturePad.machine
  protected connectApi = signaturePad.connect

  private pathNodes: Element[] = []
  private dataUrl = ""

  protected get machineProps() {
    return {
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      ...(this.pathsValue.length ? { defaultPaths: this.pathsValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onDrawEnd: (details: signaturePad.DrawEndDetails) => {
        // Capture the signature as a data URL for the hidden input / form.
        this.api?.getDataUrl("image/png").then((url) => {
          this.dataUrl = url
          this.render()
        })
        this.dispatch("draw-end", { detail: details })
      },
    }
  }

  /** Render one path element per committed stroke, plus the one being drawn. */
  protected prepare(api: SignaturePadApi): void {
    const segment = this.element.querySelector<HTMLElement>('[data-part="segment"]')
    if (!segment || !this.hasPathTemplateTarget) return

    // `currentPath` is the stroke under the pointer right now — render it last so
    // ink appears as you draw rather than only once you lift the pointer.
    const paths: string[] = api.currentPath ? [...api.paths, api.currentPath] : api.paths

    while (this.pathNodes.length > paths.length) this.pathNodes.pop()!.remove()
    while (this.pathNodes.length < paths.length) {
      const node = this.clonePath()
      segment.appendChild(node)
      this.pathNodes.push(node)
    }

    this.pathNodes.forEach((node, index) => {
      this.spread(node as HTMLElement, api.getSegmentPathProps({ path: paths[index]! }))
    })

    const hiddenInput = this.element.querySelector<HTMLElement>('[data-part="hidden-input"]')
    if (hiddenInput) this.spread(hiddenInput, api.getHiddenInputProps({ value: this.dataUrl }))
  }

  /**
   * Clone the author's path template. Markup inside a `<template>` parses as
   * HTML, so a bare `<path>` comes out as an `HTMLUnknownElement` that an `<svg>`
   * renders as nothing — rebuild those in the SVG namespace.
   */
  private clonePath(): Element {
    const source = this.pathTemplateTarget.content.firstElementChild!
    return source.namespaceURI === SVG_NAMESPACE
      ? (source.cloneNode(true) as Element)
      : toSvgElement(source)
  }

  disconnect(): void {
    for (const node of this.pathNodes) node.remove()
    this.pathNodes = []
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  get isEmpty(): boolean {
    return this.api?.empty ?? true
  }

  get paths(): string[] {
    return this.api?.paths ?? []
  }

  clear(): void {
    this.api?.clear()
  }

  /** Export the signature as a data URL (e.g. `"image/png"`). */
  toDataUrl(type: "image/png" | "image/jpeg" | "image/svg+xml" = "image/png"): Promise<string> {
    return this.api?.getDataUrl(type) ?? Promise.resolve("")
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}

/** Rebuild an HTML-parsed element (and its children) in the SVG namespace. */
function toSvgElement(source: Element): Element {
  const element = document.createElementNS(SVG_NAMESPACE, source.tagName.toLowerCase())
  for (const { name, value } of Array.from(source.attributes)) element.setAttribute(name, value)
  for (const child of Array.from(source.children)) element.appendChild(toSvgElement(child))
  return element
}
