import * as checkbox from "@zag-js/checkbox"
import { ZagController, type PartsMap } from "../zag_controller"

type CheckboxApi = checkbox.Api

/**
 * Headless checkbox. Includes a real hidden `<input type="checkbox">` so it
 * submits with a Rails form like any other field.
 *
 * ```html
 * <label data-controller="zigzag-checkbox" data-part="root"
 *        data-zigzag-checkbox-name-value="terms">
 *   <input data-part="hidden-input" />
 *   <span data-part="control" class="... data-[state=checked]:bg-indigo-600">
 *     <span data-part="indicator" class="data-[state=unchecked]:hidden">✓</span>
 *   </span>
 *   <span data-part="label">I agree to the terms</span>
 * </label>
 * ```
 *
 * Emits `zigzag-checkbox:change` with `detail` `{ checked }` (which may be
 * `"indeterminate"`).
 */
export class CheckboxController extends ZagController<CheckboxApi> {
  static values = {
    checked: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    name: { type: String, default: "" },
    value: { type: String, default: "on" },
  }

  declare readonly checkedValue: boolean
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly invalidValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly nameValue: string
  declare readonly valueValue: string

  static parts: PartsMap<CheckboxApi> = {
    root: (api) => api.getRootProps(),
    control: (api) => api.getControlProps(),
    indicator: (api) => api.getIndicatorProps(),
    label: (api) => api.getLabelProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
  }

  protected machine: checkbox.Machine = checkbox.machine
  protected connectApi = checkbox.connect

  protected get machineProps() {
    return {
      defaultChecked: this.checkedValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      value: this.valueValue,
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onCheckedChange: (details: checkbox.CheckedChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** `true`, `false`, or `"indeterminate"`. */
  get checked(): checkbox.CheckedState {
    return this.api?.checked ?? false
  }

  check(): void {
    this.api?.setChecked(true)
  }

  uncheck(): void {
    this.api?.setChecked(false)
  }

  toggle(): void {
    this.api?.toggleChecked()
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
