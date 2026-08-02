import { afterEach, describe, expect, it } from "vitest"
import { TimePickerController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zigzag-time-picker" data-part="root" data-zigzag-time-picker-value-value="14:30">
    <div data-part="control">
      <input data-part="input" />
      <button data-part="trigger">clock</button>
    </div>
    <div data-part="positioner">
      <div data-part="content">
        <div data-part="column" data-unit="hour"></div>
        <div data-part="column" data-unit="minute"></div>
        <div data-part="column" data-unit="period"></div>
      </div>
    </div>
    <template data-zigzag-time-picker-target="cellTemplate"><button data-part="cell"></button></template>
  </div>
`
let mounted: MountResult<TimePickerController>
const setup = (html = FIXTURE) => mount<TimePickerController>(html, "zigzag-time-picker", TimePickerController)
const cells = (r: HTMLElement, unit: string) => Array.from(r.querySelectorAll<HTMLElement>(`[data-unit="${unit}"] [data-part="cell"]`))
afterEach(() => mounted?.teardown())
describe("TimePickerController", () => {
  it("renders hour/minute/period cells and reflects the value", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("time-picker")
    expect(cells(mounted.root, "hour").length).toBeGreaterThan(0)
    expect(cells(mounted.root, "minute")).toHaveLength(60)
    expect(cells(mounted.root, "period").map((c) => c.textContent)).toEqual(["AM", "PM"])
    expect(mounted.controller.value).toContain("14:30")
  })
  it("updates via setValue and emits change", async () => {
    mounted = await setup()
    const changes: string[] = []
    mounted.root.addEventListener("zigzag-time-picker:change", (e) => changes.push((e as CustomEvent).detail.value))
    mounted.controller.setValue("09:15")
    await tick()
    expect(mounted.controller.value).toContain("09:15")
    expect(changes.at(-1)).toContain("09:15")
  })
})
