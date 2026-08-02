import * as menu from "@zag-js/menu"
import { ZagController, type PartsMap } from "../zag_controller"

type MenuApi = menu.Api

/**
 * Headless dropdown menu.
 *
 * ```html
 * <div data-controller="zag-menu" class="relative inline-block">
 *   <button data-part="trigger" class="...">
 *     Options <span data-part="indicator">▾</span>
 *   </button>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50 ...">
 *       <button data-part="item" data-value="edit"   class="...">Edit</button>
 *       <button data-part="item" data-value="dup"    class="...">Duplicate</button>
 *       <hr    data-part="separator" class="..." />
 *       <button data-part="item" data-value="delete" data-disabled class="...">Delete</button>
 *     </div>
 *   </div>
 * </div>
 * ```
 *
 * Emits a `zag-menu:select` CustomEvent whose `detail` is `{ value }` when an
 * item is chosen.
 */
export class MenuController extends ZagController<MenuApi> {
  static identifier = "zag-menu"

  static values = {
    placement: { type: String, default: "bottom-start" },
    gutter: { type: Number, default: 8 },
    closeOnSelect: { type: Boolean, default: true },
    loopFocus: { type: Boolean, default: false },
  }

  declare readonly placementValue: string
  declare readonly gutterValue: number
  declare readonly closeOnSelectValue: boolean
  declare readonly loopFocusValue: boolean

  static parts: PartsMap<MenuApi> = {
    trigger: (api) => api.getTriggerProps(),
    indicator: (api) => api.getIndicatorProps(),
    positioner: (api) => api.getPositionerProps(),
    arrow: (api) => api.getArrowProps(),
    arrowTip: (api) => api.getArrowTipProps(),
    content: (api) => api.getContentProps(),
    separator: (api) => api.getSeparatorProps(),
    item: {
      each: (api, element) =>
        api.getItemProps({
          value: element.dataset.value ?? element.id,
          disabled: element.hasAttribute("data-disabled"),
        }),
    },
  }

  protected machine: menu.Machine = menu.machine
  protected connectApi = menu.connect

  protected get machineProps() {
    return {
      closeOnSelect: this.closeOnSelectValue,
      loopFocus: this.loopFocusValue,
      positioning: {
        placement: this.placementValue as NonNullable<menu.Props["positioning"]>["placement"],
        gutter: this.gutterValue,
      },
      onSelect: (details: menu.SelectionDetails) => {
        this.dispatch("select", { detail: details })
      },
    }
  }

  // ── Programmatic control ────────────────────────────────────────────────

  open(): void {
    this.api?.setOpen(true)
  }

  close(): void {
    this.api?.setOpen(false)
  }

  get isOpen(): boolean {
    return this.api?.open ?? false
  }

  // ── React to option changes after connect ───────────────────────────────

  placementValueChanged(): void {
    this.reconfigure()
  }

  gutterValueChanged(): void {
    this.reconfigure()
  }

  closeOnSelectValueChanged(): void {
    this.reconfigure()
  }

  loopFocusValueChanged(): void {
    this.reconfigure()
  }
}
