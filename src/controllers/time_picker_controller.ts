import * as timePicker from "@zag-js/time-picker"
import { ZagController, type PartsMap } from "../zag_controller"

type TimePickerApi = timePicker.Api

/**
 * Headless time picker.
 *
 * Column cells (hours/minutes/seconds/period) are dynamic, so you provide an
 * `<template>` for a cell and mark each column with `data-unit`; stimulus-zag stamps
 * out the cells and wires them.
 *
 * ```html
 * <div data-controller="zag-time-picker" data-part="root">
 *   <div data-part="control">
 *     <input data-part="input" />
 *     <button data-part="trigger">🕐</button>
 *   </div>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50 flex">
 *       <div data-part="column" data-unit="hour"></div>
 *       <div data-part="column" data-unit="minute"></div>
 *       <div data-part="column" data-unit="period"></div>
 *     </div>
 *   </div>
 *   <template data-zag-time-picker-target="cellTemplate"><button data-part="cell"></button></template>
 * </div>
 * ```
 *
 * Emits `zag-time-picker:change` with `detail` `{ value }` (`"HH:mm"`).
 */
export class TimePickerController extends ZagController<TimePickerApi> {
  static identifier = "zag-time-picker"

  static targets = ["cellTemplate"]

  static values = {
    value: { type: String, default: "" },
    allowSeconds: { type: Boolean, default: false },
    open: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    name: { type: String, default: "" },
  }

  declare readonly valueValue: string
  declare readonly allowSecondsValue: boolean
  declare readonly openValue: boolean
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly nameValue: string

  declare readonly hasCellTemplateTarget: boolean
  declare readonly cellTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<TimePickerApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    input: (api) => api.getInputProps(),
    trigger: (api) => api.getTriggerProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    spacer: (api) => api.getSpacerProps(),
    column: {
      each: (api, el) => {
        const unit = el.dataset.unit
        return unit === "hour" || unit === "minute" || unit === "second"
          ? api.getColumnProps({ unit })
          : {}
      },
    },
  }

  // @zag-js/time-picker ships an older nested @zag-js/types than core, so its
  // connect/machine types don't structurally match the shared ones. Runtime is
  // fully compatible; cast to sidestep the cross-version type skew.
  protected machine: any = timePicker.machine
  protected connectApi: any = timePicker.connect

  private cellsBuilt = false
  private cellNodes: Array<{
    el: HTMLElement
    unit: string
    value: number | timePicker.TimePeriod
  }> = []

  protected get machineProps() {
    return {
      allowSeconds: this.allowSecondsValue,
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      defaultOpen: this.openValue,
      ...(this.valueValue ? { defaultValue: this.parseValue(this.valueValue) } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: timePicker.ValueChangeDetails) => {
        this.dispatch("change", { detail: { value: details.value?.toString() ?? "" } })
      },
      onOpenChange: (details: timePicker.OpenChangeDetails) => {
        this.dispatch("open-change", { detail: details })
      },
    }
  }

  /** Build the (static) column cells once, then re-spread their props each render. */
  protected prepare(api: TimePickerApi): void {
    if (!this.hasCellTemplateTarget) return

    if (!this.cellsBuilt) {
      this.cellsBuilt = true
      for (const column of this.element.querySelectorAll<HTMLElement>('[data-part="column"]')) {
        const unit = column.dataset.unit ?? ""
        const cells = this.cellsFor(api, unit)
        for (const cell of cells) {
          const el = this.cellTemplateTarget.content.firstElementChild!.cloneNode(
            true,
          ) as HTMLElement
          el.textContent = cell.label
          column.appendChild(el)
          this.cellNodes.push({ el, unit, value: cell.value })
        }
      }
    }

    for (const { el, unit, value } of this.cellNodes) {
      this.spread(el, this.cellProps(api, unit, value))
    }
  }

  disconnect(): void {
    for (const node of this.cellNodes) node.el.remove()
    this.cellNodes = []
    this.cellsBuilt = false
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  /** The selected time in 24-hour `"HH:mm:ss"` form, empty when unset. */
  get value(): string {
    return this.api?.value?.toString() ?? ""
  }

  setValue(value: string): void {
    this.api?.setValue(this.parseValue(value))
  }

  open(): void {
    this.api?.setOpen(true)
  }

  close(): void {
    this.api?.setOpen(false)
  }

  get isOpen(): boolean {
    return this.api?.open ?? false
  }

  private cellsFor(
    api: TimePickerApi,
    unit: string,
  ): Array<{ label: string; value: number | timePicker.TimePeriod }> {
    if (unit === "hour") return api.getHours()
    if (unit === "minute") return api.getMinutes()
    if (unit === "second") return api.getSeconds()
    return [
      { label: "AM", value: "am" },
      { label: "PM", value: "pm" },
    ]
  }

  private cellProps(api: TimePickerApi, unit: string, value: number | timePicker.TimePeriod) {
    if (unit === "hour") return api.getHourCellProps({ value: value as number })
    if (unit === "minute") return api.getMinuteCellProps({ value: value as number })
    if (unit === "second") return api.getSecondCellProps({ value: value as number })
    return api.getPeriodCellProps({ value: value as timePicker.TimePeriod })
  }

  private parseValue(value: string) {
    const [hour, minute, second] = value.split(":").map(Number)
    return timePicker.parse({ hour, minute, ...(second != null ? { second } : {}) })
  }

  allowSecondsValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}
