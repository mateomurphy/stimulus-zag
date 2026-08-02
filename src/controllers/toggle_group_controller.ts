import * as toggleGroup from "@zag-js/toggle-group"
import { ZagController, type PartsMap } from "../zag_controller"

type ToggleGroupApi = toggleGroup.Api

/**
 * Headless toggle group — a set of toggle buttons (e.g. a text-formatting
 * toolbar). Single- or multiple-select.
 *
 * ```html
 * <div data-controller="zag-toggle-group" data-part="root"
 *      data-zag-toggle-group-multiple-value="true">
 *   <button data-part="item" data-value="bold"   class="... data-[state=on]:bg-slate-200">B</button>
 *   <button data-part="item" data-value="italic" class="... data-[state=on]:bg-slate-200">I</button>
 * </div>
 * ```
 *
 * Emits `zag-toggle-group:change` with `detail` `{ value: string[] }`.
 */
export class ToggleGroupController extends ZagController<ToggleGroupApi> {
  static identifier = "zag-toggle-group"

  static values = {
    value: { type: Array, default: [] as string[] },
    multiple: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    orientation: { type: String, default: "horizontal" },
    loopFocus: { type: Boolean, default: true },
    rovingFocus: { type: Boolean, default: true },
    deselectable: { type: Boolean, default: true },
  }

  declare readonly valueValue: string[]
  declare readonly multipleValue: boolean
  declare readonly disabledValue: boolean
  declare readonly orientationValue: string
  declare readonly loopFocusValue: boolean
  declare readonly rovingFocusValue: boolean
  declare readonly deselectableValue: boolean

  static parts: PartsMap<ToggleGroupApi> = {
    root: (api) => api.getRootProps(),
    item: {
      each: (api, el) =>
        api.getItemProps({
          value: el.dataset.value ?? "",
          disabled: el.hasAttribute("data-disabled"),
        }),
    },
  }

  protected machine: toggleGroup.Machine = toggleGroup.machine
  protected connectApi = toggleGroup.connect

  protected get machineProps() {
    return {
      multiple: this.multipleValue,
      disabled: this.disabledValue,
      orientation: this.orientationValue as toggleGroup.Props["orientation"],
      loopFocus: this.loopFocusValue,
      rovingFocus: this.rovingFocusValue,
      deselectable: this.deselectableValue,
      ...(this.valueValue.length ? { defaultValue: this.valueValue } : {}),
      onValueChange: (details: toggleGroup.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The pressed values. */
  get value(): string[] {
    return this.api?.value ?? []
  }

  /** Set the pressed values. */
  setValue(value: string[]): void {
    this.api?.setValue(value)
  }

  multipleValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }

  loopFocusValueChanged(): void {
    this.reconfigure()
  }

  rovingFocusValueChanged(): void {
    this.reconfigure()
  }

  deselectableValueChanged(): void {
    this.reconfigure()
  }
}
