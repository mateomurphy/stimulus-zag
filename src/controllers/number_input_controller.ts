import * as numberInput from "@zag-js/number-input"
import { ZagController, type PartsMap } from "../zag_controller"

type NumberInputApi = numberInput.Api

/**
 * Headless number input with increment/decrement steppers.
 *
 * ```html
 * <div data-controller="zag-number-input" data-part="root"
 *      data-zag-number-input-min-value="0" data-zag-number-input-max-value="10">
 *   <label data-part="label">Quantity</label>
 *   <div data-part="control" class="flex">
 *     <button data-part="decrement-trigger">−</button>
 *     <input data-part="input" class="w-16 text-center" />
 *     <button data-part="increment-trigger">+</button>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-number-input:change` with `detail` `{ value, valueAsNumber }`.
 */
export class NumberInputController extends ZagController<NumberInputApi> {
  static identifier = "zag-number-input"

  static values = {
    value: { type: Number, default: 0 },
    min: { type: Number, default: Number.MIN_SAFE_INTEGER },
    max: { type: Number, default: Number.MAX_SAFE_INTEGER },
    step: { type: Number, default: 1 },
    name: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    allowMouseWheel: { type: Boolean, default: false },
    clampValueOnBlur: { type: Boolean, default: true },
  }

  declare readonly valueValue: number
  declare readonly minValue: number
  declare readonly maxValue: number
  declare readonly stepValue: number
  declare readonly nameValue: string
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly invalidValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly allowMouseWheelValue: boolean
  declare readonly clampValueOnBlurValue: boolean

  static parts: PartsMap<NumberInputApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    input: (api) => api.getInputProps(),
    valueText: (api) => api.getValueTextProps(),
    incrementTrigger: (api) => api.getIncrementTriggerProps(),
    decrementTrigger: (api) => api.getDecrementTriggerProps(),
    scrubber: (api) => api.getScrubberProps(),
  }

  protected machine: numberInput.Machine = numberInput.machine
  protected connectApi = numberInput.connect

  protected get machineProps() {
    return {
      min: this.minValue,
      max: this.maxValue,
      step: this.stepValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      allowMouseWheel: this.allowMouseWheelValue,
      clampValueOnBlur: this.clampValueOnBlurValue,
      defaultValue: String(this.valueValue),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: numberInput.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The current value as a number (`NaN` when empty). */
  get value(): number {
    return this.api?.valueAsNumber ?? Number.NaN
  }

  /** The current value as the (formatted) string shown in the field. */
  get valueAsString(): string {
    return this.api?.value ?? ""
  }

  setValue(value: number): void {
    this.api?.setValue(value)
  }

  increment(): void {
    this.api?.increment()
  }

  decrement(): void {
    this.api?.decrement()
  }

  minValueChanged(): void {
    this.reconfigure()
  }

  maxValueChanged(): void {
    this.reconfigure()
  }

  stepValueChanged(): void {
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
