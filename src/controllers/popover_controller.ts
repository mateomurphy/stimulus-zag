import * as popover from "@zag-js/popover"
import { ZagController, type PartsMap } from "../zag_controller"

type PopoverApi = popover.Api

/**
 * Headless popover — a positioned, dismissable overlay anchored to a trigger.
 *
 * ```html
 * <div data-controller="zag-popover">
 *   <button data-part="trigger" class="...">Details</button>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50 ...">
 *       <h3 data-part="title">Title</h3>
 *       <p data-part="description">Body…</p>
 *       <button data-part="close-trigger">×</button>
 *     </div>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-popover:change` with `detail` `{ open }`.
 */
export class PopoverController extends ZagController<PopoverApi> {
  static identifier = "zag-popover"

  static values = {
    open: { type: Boolean, default: false },
    modal: { type: Boolean, default: false },
    autoFocus: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
    closeOnInteractOutside: { type: Boolean, default: true },
    placement: { type: String, default: "bottom" },
    gutter: { type: Number, default: 8 },
  }

  declare readonly openValue: boolean
  declare readonly modalValue: boolean
  declare readonly autoFocusValue: boolean
  declare readonly closeOnEscapeValue: boolean
  declare readonly closeOnInteractOutsideValue: boolean
  declare readonly placementValue: string
  declare readonly gutterValue: number

  static parts: PartsMap<PopoverApi> = {
    trigger: (api) => api.getTriggerProps(),
    indicator: (api) => api.getIndicatorProps(),
    anchor: (api) => api.getAnchorProps(),
    positioner: (api) => api.getPositionerProps(),
    arrow: (api) => api.getArrowProps(),
    arrowTip: (api) => api.getArrowTipProps(),
    content: (api) => api.getContentProps(),
    title: (api) => api.getTitleProps(),
    description: (api) => api.getDescriptionProps(),
    closeTrigger: (api) => api.getCloseTriggerProps(),
  }

  protected machine: popover.Machine = popover.machine
  protected connectApi = popover.connect

  protected get machineProps() {
    return {
      defaultOpen: this.openValue,
      modal: this.modalValue,
      autoFocus: this.autoFocusValue,
      // We render the content in place rather than teleporting it to a portal.
      portalled: false,
      closeOnEscape: this.closeOnEscapeValue,
      closeOnInteractOutside: this.closeOnInteractOutsideValue,
      positioning: {
        placement: this.placementValue as NonNullable<popover.Props["positioning"]>["placement"],
        gutter: this.gutterValue,
      },
      onOpenChange: (details: popover.OpenChangeDetails) => {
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

  modalValueChanged(): void {
    this.reconfigure()
  }

  autoFocusValueChanged(): void {
    this.reconfigure()
  }

  closeOnEscapeValueChanged(): void {
    this.reconfigure()
  }

  closeOnInteractOutsideValueChanged(): void {
    this.reconfigure()
  }

  placementValueChanged(): void {
    this.reconfigure()
  }

  gutterValueChanged(): void {
    this.reconfigure()
  }
}
