import * as datePicker from "@zag-js/date-picker"
import { parseDate, type DateValue } from "@internationalized/date"
import { ZagController, type PartsMap } from "../zag_controller"

type DatePickerApi = datePicker.Api

/**
 * Headless date picker (single-date, day view).
 *
 * The calendar grid is dynamic, so you provide `<template>`s for a weekday
 * header, a week row, and a day cell; stimulus-zag renders the month from Zag's
 * `weeks`/`weekDays` and re-applies today/selected/disabled state each render.
 *
 * ```html
 * <div data-controller="zag-date-picker" data-part="root">
 *   <div data-part="control">
 *     <input data-part="input" />
 *     <button data-part="trigger">📅</button>
 *   </div>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50">
 *       <div data-part="view-control">
 *         <button data-part="prev-trigger">‹</button>
 *         <button data-part="view-trigger"><span data-part="range-text"></span></button>
 *         <button data-part="next-trigger">›</button>
 *       </div>
 *       <table data-part="table">
 *         <thead data-part="table-head">
 *           <tr data-zag-date-picker-target="weekdays"></tr>
 *         </thead>
 *         <tbody data-part="table-body" data-zag-date-picker-target="weeks"></tbody>
 *       </table>
 *     </div>
 *   </div>
 *   <template data-zag-date-picker-target="weekdayTemplate"><th></th></template>
 *   <template data-zag-date-picker-target="dayRowTemplate"><tr data-part="table-row"></tr></template>
 *   <template data-zag-date-picker-target="dayCellTemplate">
 *     <td data-part="table-cell"><button data-part="table-cell-trigger"></button></td>
 *   </template>
 * </div>
 * ```
 *
 * Emits `zag-date-picker:change` with `detail` `{ value, dates }` (ISO
 * strings and Zag DateValues).
 */
export class DatePickerController extends ZagController<DatePickerApi> {
  static identifier = "zag-date-picker"

  static targets = ["weekdays", "weekdayTemplate", "weeks", "dayRowTemplate", "dayCellTemplate"]

  static values = {
    value: { type: Array, default: [] as string[] },
    min: { type: String, default: "" },
    max: { type: String, default: "" },
    locale: { type: String, default: "en-US" },
    startOfWeek: { type: Number, default: 0 },
    closeOnSelect: { type: Boolean, default: true },
    open: { type: Boolean, default: false },
    inline: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    name: { type: String, default: "" },
  }

  declare readonly valueValue: string[]
  declare readonly minValue: string
  declare readonly maxValue: string
  declare readonly localeValue: string
  declare readonly startOfWeekValue: number
  declare readonly closeOnSelectValue: boolean
  declare readonly openValue: boolean
  declare readonly inlineValue: boolean
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean
  declare readonly nameValue: string

  declare readonly hasWeekdaysTarget: boolean
  declare readonly weekdaysTarget: HTMLElement
  declare readonly hasWeekdayTemplateTarget: boolean
  declare readonly weekdayTemplateTarget: HTMLTemplateElement
  declare readonly hasWeeksTarget: boolean
  declare readonly weeksTarget: HTMLElement
  declare readonly hasDayRowTemplateTarget: boolean
  declare readonly dayRowTemplateTarget: HTMLTemplateElement
  declare readonly hasDayCellTemplateTarget: boolean
  declare readonly dayCellTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<DatePickerApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    input: (api) => api.getInputProps(),
    trigger: (api) => api.getTriggerProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    viewControl: (api) => api.getViewControlProps(),
    prevTrigger: (api) => api.getPrevTriggerProps(),
    nextTrigger: (api) => api.getNextTriggerProps(),
    viewTrigger: (api) => api.getViewTriggerProps(),
    rangeText: (api) => api.getRangeTextProps(),
    table: (api) => api.getTableProps(),
    tableHead: (api) => api.getTableHeadProps(),
    tableBody: (api) => api.getTableBodyProps(),
  }

  protected machine: datePicker.Machine = datePicker.machine
  protected connectApi = datePicker.connect

  private weekdaySignature = ""
  private weeksSignature = ""
  private dayNodes: Array<{ cell: HTMLElement; trigger: HTMLElement | null; value: DateValue }> = []

  protected get machineProps() {
    return {
      locale: this.localeValue,
      startOfWeek: this.startOfWeekValue,
      closeOnSelect: this.closeOnSelectValue,
      inline: this.inlineValue,
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      defaultOpen: this.openValue,
      ...(this.minValue ? { min: parseDate(this.minValue) } : {}),
      ...(this.maxValue ? { max: parseDate(this.maxValue) } : {}),
      ...(this.valueValue.length ? { defaultValue: this.valueValue.map((v) => parseDate(v)) } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: datePicker.ValueChangeDetails) => {
        this.dispatch("change", {
          detail: { value: details.value.map((d) => d.toString()), dates: details.value },
        })
      },
      onOpenChange: (details: datePicker.OpenChangeDetails) => {
        this.dispatch("open-change", { detail: details })
      },
    }
  }

  /** Build the weekday headers and day grid from Zag's calendar model. */
  protected prepare(api: DatePickerApi): void {
    this.renderWeekdays(api)
    this.renderWeeks(api)
  }

  private renderWeekdays(api: DatePickerApi): void {
    if (!this.hasWeekdaysTarget || !this.hasWeekdayTemplateTarget) return
    const signature = api.weekDays.map((w) => w.short).join(",")
    if (signature === this.weekdaySignature) return
    this.weekdaySignature = signature

    this.weekdaysTarget.replaceChildren()
    for (const weekday of api.weekDays) {
      const cell = this.clone(this.weekdayTemplateTarget)
      cell.textContent = weekday.narrow
      cell.setAttribute("aria-label", weekday.long)
      this.weekdaysTarget.appendChild(cell)
    }
  }

  private renderWeeks(api: DatePickerApi): void {
    if (!this.hasWeeksTarget || !this.hasDayRowTemplateTarget || !this.hasDayCellTemplateTarget)
      return
    const weeks = api.weeks

    const signature = weeks.map((week) => week.map((day) => day.toString()).join()).join("|")
    if (signature !== this.weeksSignature) {
      this.weeksSignature = signature
      this.weeksTarget.replaceChildren()
      this.dayNodes = []
      for (const week of weeks) {
        const row = this.clone(this.dayRowTemplateTarget)
        for (const day of week) {
          const cell = this.clone(this.dayCellTemplateTarget)
          const trigger = cell.matches('[data-part="table-cell-trigger"]')
            ? cell
            : cell.querySelector<HTMLElement>('[data-part="table-cell-trigger"]')
          if (trigger) trigger.textContent = String(day.day)
          row.appendChild(cell)
          this.dayNodes.push({ cell, trigger, value: day })
        }
        this.weeksTarget.appendChild(row)
      }
    }

    for (const node of this.dayNodes) {
      this.spread(node.cell, api.getDayTableCellProps({ value: node.value }))
      if (node.trigger) {
        this.spread(node.trigger, api.getDayTableCellTriggerProps({ value: node.value }))
      }
    }
  }

  disconnect(): void {
    this.weekdaysTarget?.replaceChildren?.()
    this.weeksTarget?.replaceChildren?.()
    this.dayNodes = []
    this.weekdaySignature = ""
    this.weeksSignature = ""
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  /** Selected date(s) as ISO strings (`YYYY-MM-DD`). */
  get value(): string[] {
    return this.api?.value.map((d) => d.toString()) ?? []
  }

  setValue(value: string[]): void {
    this.api?.setValue(value.map((v) => parseDate(v)))
  }

  clear(): void {
    this.api?.clearValue()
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

  localeValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }

  private clone(template: HTMLTemplateElement): HTMLElement {
    return template.content.firstElementChild!.cloneNode(true) as HTMLElement
  }
}
