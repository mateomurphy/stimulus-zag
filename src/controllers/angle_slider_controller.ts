import * as angleSlider from "@zag-js/angle-slider"
import { ZagController, type PartsMap } from "../zag_controller"

type AngleSliderApi = angleSlider.Api

/**
 * Headless angle slider (a circular dial, 0–360°).
 *
 * ```html
 * <div data-controller="zag-angle-slider" data-part="root"
 *      data-zag-angle-slider-value-value="45">
 *   <label data-part="label">Angle</label>
 *   <div data-part="control">
 *     <div data-part="thumb"></div>
 *   </div>
 *   <span data-part="value-text"></span>
 *   <input data-part="hidden-input" />
 * </div>
 * ```
 *
 * Emits `zag-angle-slider:change` with `detail` `{ value }` (degrees).
 */
export class AngleSliderController extends ZagController<AngleSliderApi> {
  static identifier = "zag-angle-slider"

  static values = {
    value: { type: Number, default: 0 },
    step: { type: Number, default: 1 },
    name: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
  }

  declare readonly valueValue: number
  declare readonly stepValue: number
  declare readonly nameValue: string
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly invalidValue: boolean

  static parts: PartsMap<AngleSliderApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    thumb: (api) => api.getThumbProps(),
    valueText: {
      // Zag has no children prop for this part, so write the angle ourselves —
      // an empty `value-text` is the whole point of the part.
      each: (api, el) => {
        el.textContent = api.valueAsDegree
        return api.getValueTextProps()
      },
    },
    hiddenInput: (api) => api.getHiddenInputProps(),
    markerGroup: (api) => api.getMarkerGroupProps(),
    marker: { each: (api, el) => api.getMarkerProps({ value: Number(el.dataset.value) }) },
  }

  protected machine: angleSlider.Machine = angleSlider.machine
  protected connectApi = angleSlider.connect

  protected get machineProps() {
    return {
      step: this.stepValue,
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      invalid: this.invalidValue,
      defaultValue: this.valueValue,
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: angleSlider.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The current angle in degrees. */
  get value(): number {
    return this.api?.value ?? 0
  }

  setValue(value: number): void {
    this.api?.setValue(value)
  }

  stepValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}
