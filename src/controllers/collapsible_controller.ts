import * as collapsible from "@zag-js/collapsible"
import { ZagController, type PartsMap } from "../zag_controller"

type CollapsibleApi = collapsible.Api

/**
 * Headless collapsible (single show/hide region).
 *
 * ```html
 * <div data-controller="zag-collapsible" data-part="root">
 *   <button data-part="trigger" class="...">
 *     Details <span data-part="indicator" class="data-[state=open]:rotate-180">▾</span>
 *   </button>
 *   <div data-part="content" hidden>…</div>
 * </div>
 * ```
 *
 * Emits `zag-collapsible:change` with `detail` `{ open }`.
 */
export class CollapsibleController extends ZagController<CollapsibleApi> {
  static identifier = "zag-collapsible"

  static values = {
    open: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  }

  declare readonly openValue: boolean
  declare readonly disabledValue: boolean

  static parts: PartsMap<CollapsibleApi> = {
    root: (api) => api.getRootProps(),
    trigger: (api) => api.getTriggerProps(),
    content: (api) => api.getContentProps(),
    indicator: (api) => api.getIndicatorProps(),
  }

  protected machine: collapsible.Machine = collapsible.machine
  protected connectApi = collapsible.connect

  protected get machineProps() {
    return {
      defaultOpen: this.openValue,
      disabled: this.disabledValue,
      onOpenChange: (details: collapsible.OpenChangeDetails) => {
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

  disabledValueChanged(): void {
    this.reconfigure()
  }
}
