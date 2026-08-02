import * as progress from "@zag-js/progress"
import { ZagController, type PartsMap } from "../zag_controller"

type ProgressApi = progress.Api

/**
 * Headless progress bar (linear or circular).
 *
 * ```html
 * <div data-controller="zag-progress" data-part="root"
 *      data-zag-progress-value-value="40">
 *   <span data-part="label">Uploading…</span>
 *   <span data-part="value-text"></span>
 *   <div data-part="track" class="h-2 rounded bg-slate-200">
 *     <div data-part="range" class="h-full rounded bg-indigo-600"></div>
 *   </div>
 * </div>
 * ```
 *
 * The value is controlled — update `data-zag-progress-value-value` (or call
 * `set()`) as work progresses. Set `indeterminate` for an unknown-length task.
 */
export class ProgressController extends ZagController<ProgressApi> {
  static identifier = "zag-progress"

  static values = {
    value: { type: Number, default: 0 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    orientation: { type: String, default: "horizontal" },
    indeterminate: { type: Boolean, default: false },
  }

  declare valueValue: number
  declare readonly minValue: number
  declare readonly maxValue: number
  declare readonly orientationValue: string
  declare indeterminateValue: boolean

  static parts: PartsMap<ProgressApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    valueText: (api) => api.getValueTextProps(),
    track: (api) => api.getTrackProps(),
    range: (api) => api.getRangeProps(),
    circle: (api) => api.getCircleProps(),
    circleTrack: (api) => api.getCircleTrackProps(),
    circleRange: (api) => api.getCircleRangeProps(),
  }

  protected machine: progress.Machine = progress.machine
  protected connectApi = progress.connect

  protected get machineProps() {
    return {
      min: this.minValue,
      max: this.maxValue,
      orientation: this.orientationValue as progress.Props["orientation"],
      // `null` renders the indeterminate state.
      value: this.indeterminateValue ? null : this.valueValue,
    }
  }

  /** The current value (`null` when indeterminate). */
  get value(): number | null {
    return this.api?.value ?? null
  }

  /** The completion percentage (0–100). */
  get percent(): number {
    return this.api?.percent ?? 0
  }

  /**
   * Set the value (or `null` for indeterminate). Writes through the controlled
   * Stimulus value so declarative and programmatic updates share one source.
   */
  set(value: number | null): void {
    if (value === null) {
      this.indeterminateValue = true
    } else {
      this.indeterminateValue = false
      this.valueValue = value
    }
  }

  valueValueChanged(): void {
    this.reconfigure()
  }

  minValueChanged(): void {
    this.reconfigure()
  }

  maxValueChanged(): void {
    this.reconfigure()
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }

  indeterminateValueChanged(): void {
    this.reconfigure()
  }
}
