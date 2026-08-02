import * as radio from "@zag-js/radio-group"
import { ZagController, type PartsMap } from "../zag_controller"

type RadioGroupApi = radio.Api

/**
 * Headless radio group. Each item includes a real hidden `<input type="radio">`
 * so the group submits with a Rails form.
 *
 * ```html
 * <div data-controller="zag-radio-group" data-part="root"
 *      data-zag-radio-group-name-value="plan">
 *   <span data-part="label">Plan</span>
 *   <label data-part="item" data-value="basic">
 *     <input data-part="item-hidden-input" />
 *     <span data-part="item-control" class="... data-[state=checked]:border-indigo-600"></span>
 *     <span data-part="item-text">Basic</span>
 *   </label>
 *   <!-- more items … -->
 * </div>
 * ```
 *
 * Emits `zag-radio-group:change` with `detail` `{ value }`.
 */
export class RadioGroupController extends ZagController<RadioGroupApi> {
  static identifier = "zag-radio-group"

  static values = {
    value: { type: String, default: "" },
    name: { type: String, default: "" },
    orientation: { type: String, default: "vertical" },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
  }

  declare readonly valueValue: string
  declare readonly nameValue: string
  declare readonly orientationValue: string
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly invalidValue: boolean
  declare readonly readOnlyValue: boolean

  static parts: PartsMap<RadioGroupApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    indicator: (api) => api.getIndicatorProps(),
    item: { each: (api, el) => api.getItemProps(itemProps(el)) },
    itemText: { each: (api, el) => api.getItemTextProps(itemProps(el)) },
    itemControl: { each: (api, el) => api.getItemControlProps(itemProps(el)) },
    itemHiddenInput: { each: (api, el) => api.getItemHiddenInputProps(itemProps(el)) },
  }

  protected machine: radio.Machine = radio.machine
  protected connectApi = radio.connect

  protected get machineProps() {
    return {
      orientation: this.orientationValue as radio.Props["orientation"],
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      ...(this.valueValue ? { defaultValue: this.valueValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: radio.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The selected value, or `null`. */
  get value(): string | null {
    return this.api?.value ?? null
  }

  /** Select an item by value. */
  select(value: string): void {
    this.api?.setValue(value)
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  requiredValueChanged(): void {
    this.reconfigure()
  }

  invalidValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}

/** Resolve `{ value, disabled }` for any part inside (or being) a radio item. */
function itemProps(element: HTMLElement): radio.ItemProps {
  const item = element.matches('[data-part="item"]')
    ? element
    : element.closest<HTMLElement>('[data-part="item"]')
  return {
    value: item?.dataset.value ?? element.dataset.value ?? "",
    disabled: item?.hasAttribute("data-disabled") || element.hasAttribute("data-disabled"),
  }
}
