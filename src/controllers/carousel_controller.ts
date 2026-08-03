import * as carousel from "@zag-js/carousel"
import { ZagController, type PartsMap } from "../zag_controller"

type CarouselApi = carousel.Api

/**
 * Headless carousel / slider gallery.
 *
 * Slides are authored as `item` parts (index comes from DOM order, and drives
 * `slideCount`). Page indicators are dynamic, so you provide an `<template>` and
 * stimulus-zag stamps one out per page.
 *
 * ```html
 * <div data-controller="zag-carousel" data-part="root">
 *   <div data-part="control">
 *     <button data-part="prev-trigger">‹</button>
 *     <button data-part="next-trigger">›</button>
 *   </div>
 *   <div data-part="item-group">
 *     <div data-part="item"><img src="1.jpg" /></div>
 *     <div data-part="item"><img src="2.jpg" /></div>
 *   </div>
 *   <div data-part="indicator-group" data-zag-carousel-target="indicators"></div>
 *   <template data-zag-carousel-target="indicatorTemplate">
 *     <button data-part="indicator"></button>
 *   </template>
 * </div>
 * ```
 *
 * Emits `zag-carousel:change` with `detail` `{ page }`.
 */
export class CarouselController extends ZagController<CarouselApi> {
  static identifier = "zag-carousel"

  static targets = ["indicators", "indicatorTemplate"]

  static values = {
    page: { type: Number, default: 0 },
    slidesPerPage: { type: Number, default: 1 },
    orientation: { type: String, default: "horizontal" },
    spacing: { type: String, default: "0px" },
    loop: { type: Boolean, default: false },
    allowMouseDrag: { type: Boolean, default: false },
    autoplay: { type: Boolean, default: false },
  }

  declare readonly pageValue: number
  declare readonly slidesPerPageValue: number
  declare readonly orientationValue: string
  declare readonly spacingValue: string
  declare readonly loopValue: boolean
  declare readonly allowMouseDragValue: boolean
  declare readonly autoplayValue: boolean

  declare readonly hasIndicatorsTarget: boolean
  declare readonly indicatorsTarget: HTMLElement
  declare readonly hasIndicatorTemplateTarget: boolean
  declare readonly indicatorTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<CarouselApi> = {
    root: (api) => api.getRootProps(),
    control: (api) => api.getControlProps(),
    prevTrigger: (api) => api.getPrevTriggerProps(),
    nextTrigger: (api) => api.getNextTriggerProps(),
    autoplayTrigger: (api) => api.getAutoplayTriggerProps(),
    progressText: (api) => api.getProgressTextProps(),
    itemGroup: (api) => api.getItemGroupProps(),
    indicatorGroup: (api) => api.getIndicatorGroupProps(),
    item: { each: (api, el) => api.getItemProps({ index: indexAmong(el, "item") }) },
    indicator: {
      each: (api, el) => api.getIndicatorProps({ index: Number(el.dataset.index) }),
    },
  }

  protected machine: carousel.Machine = carousel.machine
  protected connectApi = carousel.connect

  private indicatorSignature = ""
  private indicators: HTMLElement[] = []

  protected get machineProps() {
    return {
      slideCount: this.element.querySelectorAll('[data-part="item"]').length,
      slidesPerPage: this.slidesPerPageValue,
      orientation: this.orientationValue as carousel.Props["orientation"],
      spacing: this.spacingValue,
      loop: this.loopValue,
      allowMouseDrag: this.allowMouseDragValue,
      autoplay: this.autoplayValue,
      defaultPage: this.pageValue,
      onPageChange: (details: carousel.PageChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** Render one indicator per page. */
  protected prepare(api: CarouselApi): void {
    if (!this.hasIndicatorsTarget || !this.hasIndicatorTemplateTarget) return
    const count = api.pageSnapPoints.length
    if (String(count) === this.indicatorSignature) return
    this.indicatorSignature = String(count)

    for (const node of this.indicators) node.remove()
    this.indicators = []
    for (let index = 0; index < count; index += 1) {
      const node = this.indicatorTemplateTarget.content.firstElementChild!.cloneNode(
        true,
      ) as HTMLElement
      node.dataset.index = String(index)
      this.indicatorsTarget.appendChild(node)
      this.indicators.push(node)
    }
  }

  disconnect(): void {
    for (const node of this.indicators) node.remove()
    this.indicators = []
    this.indicatorSignature = ""
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  get page(): number {
    return this.api?.page ?? 0
  }

  next(): void {
    this.api?.scrollNext()
  }

  previous(): void {
    this.api?.scrollPrev()
  }

  scrollTo(page: number): void {
    this.api?.scrollTo(page)
  }

  slidesPerPageValueChanged(): void {
    this.reconfigure()
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }

  loopValueChanged(): void {
    this.reconfigure()
  }
}

/** 0-based index of an element among the parts of `part` inside the controller. */
function indexAmong(element: HTMLElement, part: string): number {
  const selector = `[data-part="${part}"]`
  const scope = element.closest<HTMLElement>('[data-part="item-group"]') ?? element.parentElement
  const peers = Array.from(scope?.querySelectorAll<HTMLElement>(selector) ?? [])
  return Math.max(0, peers.indexOf(element))
}
