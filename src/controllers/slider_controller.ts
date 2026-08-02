import * as slider from "@zag-js/slider"
import { ZagController, type PartsMap } from "../zag_controller"

type SliderApi = slider.Api

/**
 * Headless slider — single or multi-thumb (range).
 *
 * ```html
 * <div data-controller="zag-slider" data-part="root"
 *      data-zag-slider-value-value="[40]">
 *   <label data-part="label">Volume</label>
 *   <div data-part="control" class="relative">
 *     <div data-part="track" class="h-1 rounded bg-slate-200">
 *       <div data-part="range" class="h-full rounded bg-indigo-600"></div>
 *     </div>
 *     <div data-part="thumb" class="h-4 w-4 rounded-full bg-white shadow ring-1">
 *       <input data-part="hidden-input" />
 *     </div>
 *   </div>
 * </div>
 * ```
 *
 * For a range slider, render one `thumb` (each with its own `hidden-input`) per
 * value; thumb order maps to value order. Emits `zag-slider:change`
 * (`{ value: number[] }`) while dragging and `zag-slider:change-end` when
 * dragging stops.
 */
export class SliderController extends ZagController<SliderApi> {
  static identifier = "zag-slider"

  static values = {
    value: { type: Array, default: [0] as number[] },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    orientation: { type: String, default: "horizontal" },
    name: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
  }

  declare readonly valueValue: number[]
  declare readonly minValue: number
  declare readonly maxValue: number
  declare readonly stepValue: number
  declare readonly orientationValue: string
  declare readonly nameValue: string
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean

  static parts: PartsMap<SliderApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    track: (api) => api.getTrackProps(),
    range: (api) => api.getRangeProps(),
    valueText: (api) => api.getValueTextProps(),
    markerGroup: (api) => api.getMarkerGroupProps(),
    thumb: { each: (api, el) => api.getThumbProps({ index: indexAmong(el, "thumb") }) },
    hiddenInput: {
      each: (api, el) => api.getHiddenInputProps({ index: indexAmong(el, "hidden-input") }),
    },
    marker: { each: (api, el) => api.getMarkerProps({ value: Number(el.dataset.value) }) },
  }

  protected machine: slider.Machine = slider.machine
  protected connectApi = slider.connect

  protected get machineProps() {
    return {
      min: this.minValue,
      max: this.maxValue,
      step: this.stepValue,
      orientation: this.orientationValue as slider.Props["orientation"],
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      defaultValue: this.valueValue,
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: slider.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
      onValueChangeEnd: (details: slider.ValueChangeDetails) => {
        this.dispatch("change-end", { detail: details })
      },
    }
  }

  /** The current thumb values. */
  get value(): number[] {
    return this.api?.value ?? []
  }

  /** Set all thumb values. */
  setValue(value: number[]): void {
    this.api?.setValue(value)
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

  orientationValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}

/** 0-based index of an element among the parts of `part` inside its control. */
function indexAmong(element: HTMLElement, part: string): number {
  const selector = `[data-part="${part}"]`
  const scope = element.closest<HTMLElement>('[data-part="control"]') ?? element.parentElement
  const peers = Array.from(scope?.querySelectorAll<HTMLElement>(selector) ?? [])
  return Math.max(0, peers.indexOf(element))
}
