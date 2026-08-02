import * as pagination from "@zag-js/pagination"
import { ZagController, type PartsMap } from "../zag_controller"

type PaginationApi = pagination.Api

/**
 * Headless pagination.
 *
 * Unlike the other components, the page buttons are dynamic — Zag decides which
 * page numbers and ellipses to show. You provide `<template>`s for a page item
 * and (optionally) an ellipsis, and stimulus-zag stamps them out into the list.
 *
 * ```html
 * <nav data-controller="zag-pagination" data-part="root"
 *      data-zag-pagination-count-value="200"
 *      data-zag-pagination-page-size-value="20">
 *   <button data-part="prev-trigger">Prev</button>
 *   <ul data-zag-pagination-target="list" class="flex gap-1">
 *     <template data-zag-pagination-target="pageTemplate">
 *       <li><button data-part="item" class="... data-[selected]:bg-indigo-600"></button></li>
 *     </template>
 *     <template data-zag-pagination-target="ellipsisTemplate">
 *       <li><span data-part="ellipsis">…</span></li>
 *     </template>
 *   </ul>
 *   <button data-part="next-trigger">Next</button>
 * </nav>
 * ```
 *
 * Emits `zag-pagination:change` with `detail` `{ page, pageSize }`.
 */
export class PaginationController extends ZagController<PaginationApi> {
  static identifier = "zag-pagination"

  static targets = ["list", "pageTemplate", "ellipsisTemplate"]

  static values = {
    count: { type: Number, default: 0 },
    pageSize: { type: Number, default: 10 },
    page: { type: Number, default: 1 },
    siblingCount: { type: Number, default: 1 },
  }

  declare readonly countValue: number
  declare readonly pageSizeValue: number
  declare readonly pageValue: number
  declare readonly siblingCountValue: number

  declare readonly hasListTarget: boolean
  declare readonly listTarget: HTMLElement
  declare readonly hasPageTemplateTarget: boolean
  declare readonly pageTemplateTarget: HTMLTemplateElement
  declare readonly hasEllipsisTemplateTarget: boolean
  declare readonly ellipsisTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<PaginationApi> = {
    root: (api) => api.getRootProps(),
    prevTrigger: (api) => api.getPrevTriggerProps(),
    nextTrigger: (api) => api.getNextTriggerProps(),
    firstTrigger: (api) => api.getFirstTriggerProps(),
    lastTrigger: (api) => api.getLastTriggerProps(),
    item: {
      each: (api, el) => api.getItemProps({ type: "page", value: Number(el.dataset.value) }),
    },
    ellipsis: { each: (api, el) => api.getEllipsisProps({ index: Number(el.dataset.index) }) },
  }

  protected machine: pagination.Machine = pagination.machine
  protected connectApi = pagination.connect

  private generated: HTMLElement[] = []
  private pagesSignature = ""

  protected get machineProps() {
    return {
      count: this.countValue,
      pageSize: this.pageSizeValue,
      siblingCount: this.siblingCountValue,
      ...(this.pageValue > 1 ? { defaultPage: this.pageValue } : {}),
      onPageChange: (details: pagination.PageChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** Reconcile the dynamic page/ellipsis elements before the base spreads props. */
  protected prepare(api: PaginationApi): void {
    if (!this.hasListTarget || !this.hasPageTemplateTarget) return

    const pages = api.pages
    const signature = JSON.stringify(pages)
    if (signature === this.pagesSignature) return
    this.pagesSignature = signature

    for (const node of this.generated) node.remove()
    this.generated = []

    const fragment = document.createDocumentFragment()
    let ellipsisIndex = 0

    for (const entry of pages) {
      if (entry.type === "page") {
        const node = this.clone(this.pageTemplateTarget)
        const item = this.partIn(node, "item")
        if (item) {
          item.dataset.value = String(entry.value)
          item.textContent = String(entry.value)
        }
        fragment.appendChild(node)
        this.generated.push(node)
      } else {
        const template = this.hasEllipsisTemplateTarget
          ? this.ellipsisTemplateTarget
          : this.pageTemplateTarget
        const node = this.clone(template)
        const ellipsis = this.partIn(node, "ellipsis")
        if (ellipsis) ellipsis.dataset.index = String(ellipsisIndex)
        ellipsisIndex += 1
        fragment.appendChild(node)
        this.generated.push(node)
      }
    }

    this.listTarget.appendChild(fragment)
  }

  disconnect(): void {
    for (const node of this.generated) node.remove()
    this.generated = []
    this.pagesSignature = ""
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  get page(): number {
    return this.api?.page ?? 1
  }

  get totalPages(): number {
    return this.api?.totalPages ?? 0
  }

  setPage(page: number): void {
    this.api?.setPage(page)
  }

  next(): void {
    this.api?.goToNextPage()
  }

  previous(): void {
    this.api?.goToPrevPage()
  }

  // ── React to option changes ───────────────────────────────────────────────

  countValueChanged(): void {
    this.reconfigure()
  }

  pageSizeValueChanged(): void {
    this.reconfigure()
  }

  siblingCountValueChanged(): void {
    this.reconfigure()
  }

  pageValueChanged(): void {
    // `defaultPage` only applies at init; drive later changes through the api.
    this.api?.setPage(this.pageValue)
  }

  private clone(template: HTMLTemplateElement): HTMLElement {
    return template.content.firstElementChild!.cloneNode(true) as HTMLElement
  }

  private partIn(node: HTMLElement, part: string): HTMLElement | null {
    const selector = `[data-part="${part}"]`
    return node.matches(selector) ? node : node.querySelector<HTMLElement>(selector)
  }
}
