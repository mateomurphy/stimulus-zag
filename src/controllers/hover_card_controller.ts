import * as hoverCard from "@zag-js/hover-card"
import { ZagController, type PartsMap } from "../zag_controller"

type HoverCardApi = hoverCard.Api

/**
 * Headless hover card — a rich preview that opens on hover/focus of the
 * trigger (think GitHub's user hovercards).
 *
 * ```html
 * <span data-controller="zag-hover-card" class="relative inline-block">
 *   <a data-part="trigger" href="/users/ada">@ada</a>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50 ...">…profile…</div>
 *   </div>
 * </span>
 * ```
 *
 * Emits `zag-hover-card:change` with `detail` `{ open }`.
 */
export class HoverCardController extends ZagController<HoverCardApi> {
  static identifier = "zag-hover-card"

  static values = {
    open: { type: Boolean, default: false },
    openDelay: { type: Number, default: 700 },
    closeDelay: { type: Number, default: 300 },
    placement: { type: String, default: "bottom" },
    gutter: { type: Number, default: 8 },
  }

  declare readonly openValue: boolean
  declare readonly openDelayValue: number
  declare readonly closeDelayValue: number
  declare readonly placementValue: string
  declare readonly gutterValue: number

  static parts: PartsMap<HoverCardApi> = {
    trigger: (api) => api.getTriggerProps(),
    positioner: (api) => api.getPositionerProps(),
    arrow: (api) => api.getArrowProps(),
    arrowTip: (api) => api.getArrowTipProps(),
    content: (api) => api.getContentProps(),
  }

  protected machine: hoverCard.Machine = hoverCard.machine
  protected connectApi = hoverCard.connect

  protected get machineProps() {
    return {
      defaultOpen: this.openValue,
      openDelay: this.openDelayValue,
      closeDelay: this.closeDelayValue,
      positioning: {
        placement: this.placementValue as NonNullable<hoverCard.Props["positioning"]>["placement"],
        gutter: this.gutterValue,
      },
      onOpenChange: (details: hoverCard.OpenChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  open(): void {
    this.api?.setOpen(true)
  }

  close(): void {
    this.api?.setOpen(false)
  }

  get isOpen(): boolean {
    return this.api?.open ?? false
  }

  openDelayValueChanged(): void {
    this.reconfigure()
  }

  closeDelayValueChanged(): void {
    this.reconfigure()
  }

  placementValueChanged(): void {
    this.reconfigure()
  }

  gutterValueChanged(): void {
    this.reconfigure()
  }
}
