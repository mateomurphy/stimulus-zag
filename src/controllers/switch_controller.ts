import * as zagSwitch from "@zag-js/switch"
import { ZagController, type PartsMap } from "../zag_controller"

type SwitchApi = zagSwitch.Api

/**
 * Headless toggle switch. Includes a real hidden `<input type="checkbox">` so
 * it submits with a Rails form like any other field.
 *
 * ```html
 * <label data-controller="zag-switch" data-part="root"
 *        data-zag-switch-name-value="notifications">
 *   <input data-part="hidden-input" />
 *   <span data-part="control" class="... data-[state=checked]:bg-indigo-600">
 *     <span data-part="thumb" class="... data-[state=checked]:translate-x-5"></span>
 *   </span>
 *   <span data-part="label">Email notifications</span>
 * </label>
 * ```
 *
 * Emits `zag-switch:change` with `detail` `{ checked }`.
 */
export class SwitchController extends ZagController<SwitchApi> {
  static identifier = "zag-switch"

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

  static parts: PartsMap<SwitchApi> = {
    root: (api) => api.getRootProps(),
    control: (api) => api.getControlProps(),
    thumb: (api) => api.getThumbProps(),
    label: (api) => api.getLabelProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
  }

  protected machine: zagSwitch.Machine = zagSwitch.machine
  protected connectApi = zagSwitch.connect

  protected get machineProps() {
    return {
      defaultChecked: this.checkedValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      value: this.valueValue,
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onCheckedChange: (details: zagSwitch.CheckedChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  get checked(): boolean {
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
