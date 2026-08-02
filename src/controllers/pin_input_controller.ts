import * as pinInput from "@zag-js/pin-input"
import { ZagController, type PartsMap } from "../zag_controller"

type PinInputApi = pinInput.Api

/**
 * Headless pin / OTP input — a row of single-character fields.
 *
 * ```html
 * <div data-controller="zag-pin-input" data-part="root"
 *      data-zag-pin-input-otp-value="true">
 *   <label data-part="label">Verification code</label>
 *   <div data-part="control">
 *     <input data-part="input" />
 *     <input data-part="input" />
 *     <input data-part="input" />
 *     <input data-part="input" />
 *   </div>
 *   <input data-part="hidden-input" />
 * </div>
 * ```
 *
 * The field count is taken from the number of `input` parts you render. Emits
 * `zag-pin-input:change` with `detail` `{ value, valueAsString }` on every
 * keystroke, and `zag-pin-input:complete` when all fields are filled.
 */
export class PinInputController extends ZagController<PinInputApi> {
  static identifier = "zag-pin-input"

  static values = {
    value: { type: Array, default: [] as string[] },
    count: { type: Number, default: 0 },
    type: { type: String, default: "numeric" },
    otp: { type: Boolean, default: false },
    mask: { type: Boolean, default: false },
    placeholder: { type: String, default: "○" },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    blurOnComplete: { type: Boolean, default: false },
    selectOnFocus: { type: Boolean, default: false },
    name: { type: String, default: "" },
  }

  declare readonly valueValue: string[]
  declare readonly countValue: number
  declare readonly typeValue: string
  declare readonly otpValue: boolean
  declare readonly maskValue: boolean
  declare readonly placeholderValue: string
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly invalidValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly blurOnCompleteValue: boolean
  declare readonly selectOnFocusValue: boolean
  declare readonly nameValue: string

  static parts: PartsMap<PinInputApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
    input: { each: (api, el) => api.getInputProps({ index: inputIndex(el) }) },
  }

  protected machine: pinInput.Machine = pinInput.machine
  protected connectApi = pinInput.connect

  protected get machineProps() {
    return {
      count: this.countValue || this.inputCount,
      type: this.typeValue as pinInput.Props["type"],
      otp: this.otpValue,
      mask: this.maskValue,
      placeholder: this.placeholderValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      blurOnComplete: this.blurOnCompleteValue,
      selectOnFocus: this.selectOnFocusValue,
      ...(this.valueValue.length ? { defaultValue: this.valueValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: pinInput.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
      onValueComplete: (details: pinInput.ValueChangeDetails) => {
        this.dispatch("complete", { detail: details })
      },
    }
  }

  /** The entered value as a single string. */
  get value(): string {
    return this.api?.valueAsString ?? ""
  }

  /** Set all fields from a string or array. */
  setValue(value: string | string[]): void {
    this.api?.setValue(Array.isArray(value) ? value : value.split(""))
  }

  /** Clear all fields. */
  clear(): void {
    this.api?.clearValue()
  }

  /** Focus the first empty field. */
  focus(): void {
    this.api?.focus()
  }

  private get inputCount(): number {
    return this.element.querySelectorAll('[data-part="input"]').length
  }

  typeValueChanged(): void {
    this.reconfigure()
  }

  otpValueChanged(): void {
    this.reconfigure()
  }

  maskValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  invalidValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}

/** 1-based → 0-based index of a pin field, from its position among siblings. */
function inputIndex(element: HTMLElement): number {
  const scope = element.closest<HTMLElement>('[data-part="control"]') ?? element.parentElement
  const inputs = Array.from(scope?.querySelectorAll<HTMLElement>('[data-part="input"]') ?? [])
  return Math.max(0, inputs.indexOf(element))
}
