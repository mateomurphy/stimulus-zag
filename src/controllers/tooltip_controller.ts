import * as tooltip from "@zag-js/tooltip"
import { ZagController, type PartsMap } from "../zag_controller"

type TooltipApi = tooltip.Api

/**
 * Headless tooltip — shows on hover/focus after a delay.
 *
 * ```html
 * <span data-controller="zag-tooltip" class="relative inline-block">
 *   <button data-part="trigger" class="...">Hover me</button>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50 ...">Helpful hint</div>
 *   </div>
 * </span>
 * ```
 *
 * Emits `zag-tooltip:change` with `detail` `{ open }`.
 */
export class TooltipController extends ZagController<TooltipApi> {
  static identifier = "zag-tooltip"

  static values = {
    open: { type: Boolean, default: false },
    openDelay: { type: Number, default: 1000 },
    closeDelay: { type: Number, default: 500 },
    closeOnEscape: { type: Boolean, default: true },
    closeOnPointerDown: { type: Boolean, default: true },
    interactive: { type: Boolean, default: false },
    placement: { type: String, default: "bottom" },
    gutter: { type: Number, default: 8 },
  }

  declare readonly openValue: boolean
  declare readonly openDelayValue: number
  declare readonly closeDelayValue: number
  declare readonly closeOnEscapeValue: boolean
  declare readonly closeOnPointerDownValue: boolean
  declare readonly interactiveValue: boolean
  declare readonly placementValue: string
  declare readonly gutterValue: number

  static parts: PartsMap<TooltipApi> = {
    trigger: (api) => api.getTriggerProps(),
    positioner: (api) => api.getPositionerProps(),
    arrow: (api) => api.getArrowProps(),
    arrowTip: (api) => api.getArrowTipProps(),
    content: (api) => api.getContentProps(),
  }

  protected machine: tooltip.Machine = tooltip.machine
  protected connectApi = tooltip.connect

  protected get machineProps() {
    return {
      defaultOpen: this.openValue,
      openDelay: this.openDelayValue,
      closeDelay: this.closeDelayValue,
      closeOnEscape: this.closeOnEscapeValue,
      closeOnPointerDown: this.closeOnPointerDownValue,
      interactive: this.interactiveValue,
      positioning: {
        placement: this.placementValue as NonNullable<tooltip.Props["positioning"]>["placement"],
        gutter: this.gutterValue,
      },
      onOpenChange: (details: tooltip.OpenChangeDetails) => {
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

  closeOnEscapeValueChanged(): void {
    this.reconfigure()
  }

  closeOnPointerDownValueChanged(): void {
    this.reconfigure()
  }

  interactiveValueChanged(): void {
    this.reconfigure()
  }

  placementValueChanged(): void {
    this.reconfigure()
  }

  gutterValueChanged(): void {
    this.reconfigure()
  }
}
