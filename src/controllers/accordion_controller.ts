import * as accordion from "@zag-js/accordion"
import { ZagController, type PartsMap } from "../zag_controller"

type AccordionApi = accordion.Api

/**
 * Headless accordion — one or more collapsible sections.
 *
 * ```html
 * <div data-controller="zag-accordion" data-part="root">
 *   <div data-part="item" data-value="one">
 *     <h3>
 *       <button data-part="itemTrigger" class="...">
 *         Section one <span data-part="itemIndicator">▾</span>
 *       </button>
 *     </h3>
 *     <div data-part="itemContent" class="...">…</div>
 *   </div>
 *   <!-- more items … -->
 * </div>
 * ```
 *
 * Each section is a `data-part="item"` carrying `data-value`; its trigger,
 * content, and indicator live inside it and inherit that value automatically.
 *
 * Emits `zag-accordion:change` with `detail` `{ value: string[] }` (the
 * currently expanded values).
 */
export class AccordionController extends ZagController<AccordionApi> {
  static identifier = "zag-accordion"

  static values = {
    multiple: { type: Boolean, default: false },
    collapsible: { type: Boolean, default: false },
    orientation: { type: String, default: "vertical" },
    disabled: { type: Boolean, default: false },
    value: { type: Array, default: [] as string[] },
  }

  declare readonly multipleValue: boolean
  declare readonly collapsibleValue: boolean
  declare readonly orientationValue: string
  declare readonly disabledValue: boolean
  declare readonly valueValue: string[]

  static parts: PartsMap<AccordionApi> = {
    root: (api) => api.getRootProps(),
    item: { each: (api, el) => api.getItemProps(itemProps(el)) },
    itemTrigger: { each: (api, el) => api.getItemTriggerProps(itemProps(el)) },
    itemContent: { each: (api, el) => api.getItemContentProps(itemProps(el)) },
    itemIndicator: { each: (api, el) => api.getItemIndicatorProps(itemProps(el)) },
  }

  protected machine: accordion.Machine = accordion.machine
  protected connectApi = accordion.connect

  protected get machineProps() {
    return {
      multiple: this.multipleValue,
      collapsible: this.collapsibleValue,
      orientation: this.orientationValue as accordion.Props["orientation"],
      disabled: this.disabledValue,
      // Only pass a default value when one was supplied, to stay uncontrolled.
      ...(this.valueValue.length ? { defaultValue: this.valueValue } : {}),
      onValueChange: (details: accordion.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  multipleValueChanged(): void {
    this.reconfigure()
  }

  collapsibleValueChanged(): void {
    this.reconfigure()
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }
}

/** Resolve the `{ value, disabled }` for any part inside (or being) an item. */
function itemProps(element: HTMLElement): accordion.ItemProps {
  const item = element.matches('[data-part="item"]')
    ? element
    : element.closest<HTMLElement>('[data-part="item"]')
  return {
    value: item?.dataset.value ?? element.dataset.value ?? "",
    disabled: item?.hasAttribute("data-disabled") || element.hasAttribute("data-disabled"),
  }
}
