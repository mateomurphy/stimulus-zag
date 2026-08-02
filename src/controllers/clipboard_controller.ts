import * as clipboard from "@zag-js/clipboard"
import { ZagController, type PartsMap } from "../zag_controller"

type ClipboardApi = clipboard.Api

/**
 * Headless "copy to clipboard" control.
 *
 * ```html
 * <div data-controller="zag-clipboard" data-part="root"
 *      data-zag-clipboard-value-value="npm install stimulus-zag">
 *   <label data-part="label">Install</label>
 *   <div data-part="control" class="flex">
 *     <input data-part="input" class="..." />
 *     <button data-part="trigger">
 *       <span data-part="indicator" data-copied="Copied!">Copy</span>
 *     </button>
 *   </div>
 * </div>
 * ```
 *
 * The `indicator` reflects `data-state="copied" | "idle"` for styling.
 * Emits `zag-clipboard:copy` with `detail` `{ copied }`.
 */
export class ClipboardController extends ZagController<ClipboardApi> {
  static identifier = "zag-clipboard"

  static values = {
    value: { type: String, default: "" },
    timeout: { type: Number, default: 3000 },
  }

  declare valueValue: string
  declare readonly timeoutValue: number

  static parts: PartsMap<ClipboardApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    input: (api) => api.getInputProps(),
    trigger: (api) => api.getTriggerProps(),
    indicator: (api) => api.getIndicatorProps({ copied: api.copied }),
  }

  protected machine: clipboard.Machine = clipboard.machine
  protected connectApi = clipboard.connect

  protected get machineProps() {
    return {
      value: this.valueValue,
      timeout: this.timeoutValue,
      onStatusChange: (details: clipboard.CopyStatusDetails) => {
        this.dispatch("copy", { detail: details })
      },
    }
  }

  /** Whether the value was recently copied. */
  get copied(): boolean {
    return this.api?.copied ?? false
  }

  /** The text that will be copied. */
  get value(): string {
    return this.api?.value ?? ""
  }

  setValue(value: string): void {
    // `value` is controlled; write through the Stimulus value.
    this.valueValue = value
  }

  /** Copy the value to the clipboard. */
  copy(): void {
    this.api?.copy()
  }

  valueValueChanged(): void {
    this.reconfigure()
  }

  timeoutValueChanged(): void {
    this.reconfigure()
  }
}
