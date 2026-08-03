import { afterEach, describe, expect, it } from "vitest"
import { AngleSliderController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zag-angle-slider" data-part="root" data-zag-angle-slider-value-value="45">
    <label data-part="label">Angle</label>
    <div data-part="control"><div data-part="thumb"></div></div>
    <span data-part="value-text"></span>
    <input data-part="hidden-input" />
  </div>
`
let mounted: MountResult<AngleSliderController>
const setup = (html = FIXTURE) =>
  mount<AngleSliderController>(html, "zag-angle-slider", AngleSliderController)
const part = (r: HTMLElement, n: string) => r.querySelector<HTMLElement>(`[data-part="${n}"]`)!
afterEach(() => mounted?.teardown())
describe("AngleSliderController", () => {
  it("reflects the initial angle", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("angle-slider")
    expect(mounted.controller.value).toBe(45)
    expect(part(mounted.root, "thumb").getAttribute("aria-valuenow")).toBe("45")
  })
  it("updates via setValue and emits change", async () => {
    mounted = await setup()
    const changes: number[] = []
    mounted.root.addEventListener("zag-angle-slider:change", (e) =>
      changes.push((e as CustomEvent).detail.value),
    )
    mounted.controller.setValue(90)
    await tick()
    expect(mounted.controller.value).toBe(90)
    expect(changes.at(-1)).toBe(90)
  })
  it("writes the angle into value-text", async () => {
    mounted = await setup()
    expect(part(mounted.root, "value-text").textContent).toBe("45deg")
    mounted.controller.setValue(90)
    await tick()
    expect(part(mounted.root, "value-text").textContent).toBe("90deg")
  })
})
