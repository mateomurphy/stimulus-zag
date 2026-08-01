import { afterEach, describe, expect, it } from "vitest"
import { DatePickerController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-date-picker" data-part="root"
       data-zigzag-date-picker-value-value='["2026-08-12"]'
       data-zigzag-date-picker-inline-value="true">
    <div data-part="view-control">
      <button data-part="prev-trigger">prev</button>
      <button data-part="view-trigger"><span data-part="range-text"></span></button>
      <button data-part="next-trigger">next</button>
    </div>
    <div data-part="table">
      <div data-part="table-head"><div data-zigzag-date-picker-target="weekdays" role="row"></div></div>
      <div data-part="table-body" data-zigzag-date-picker-target="weeks"></div>
    </div>
    <template data-zigzag-date-picker-target="weekdayTemplate"><span role="columnheader"></span></template>
    <template data-zigzag-date-picker-target="dayRowTemplate"><div data-part="table-row" role="row"></div></template>
    <template data-zigzag-date-picker-target="dayCellTemplate">
      <div data-part="table-cell"><button data-part="table-cell-trigger"></button></div>
    </template>
  </div>
`

let mounted: MountResult<DatePickerController>
const setup = (html = FIXTURE) => mount<DatePickerController>(html, "zigzag-date-picker", DatePickerController)

const cells = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[data-part="table-cell-trigger"]'))

afterEach(() => mounted?.teardown())

describe("DatePickerController", () => {
  it("renders the weekday headers and a 6x7 day grid", async () => {
    mounted = await setup()

    const weekdays = mounted.root.querySelectorAll('[data-zigzag-date-picker-target="weekdays"] [role="columnheader"]')
    expect(weekdays).toHaveLength(7)
    // 6 weeks * 7 days
    expect(cells(mounted.root)).toHaveLength(42)
    expect(mounted.element.getAttribute("data-scope")).toBe("date-picker")
  })

  it("marks the selected date and exposes it as ISO", async () => {
    mounted = await setup()

    expect(mounted.controller.value).toEqual(["2026-08-12"])
    const selected = mounted.root.querySelector('[data-part="table-cell-trigger"][data-selected]')
    expect(selected?.textContent).toBe("12")
  })

  it("selects a day when its cell trigger is clicked", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zigzag-date-picker:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    const fifteen = cells(mounted.root).find(
      (c) => c.textContent === "15" && c.getAttribute("data-value") === "2026-08-15",
    )!
    fifteen.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toEqual(["2026-08-15"])
    expect(changes.at(-1)).toEqual(["2026-08-15"])
  })

  it("navigates to the next month, re-rendering the grid", async () => {
    mounted = await setup()
    const before = cells(mounted.root).map((c) => c.getAttribute("data-value"))

    mounted.root
      .querySelector<HTMLElement>('[data-part="next-trigger"]')!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    const after = cells(mounted.root).map((c) => c.getAttribute("data-value"))
    expect(after).not.toEqual(before)
    // September should now be represented
    expect(after.some((v) => v?.startsWith("2026-09"))).toBe(true)
  })
})
