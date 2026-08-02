import { afterEach, describe, expect, it } from "vitest"
import { TimerController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zigzag-timer" data-part="root" data-zigzag-timer-target-ms-value="60000" data-zigzag-timer-countdown-value="true">
    <div data-part="area">
      <div data-part="item" data-type="minutes"><span data-part="item-value"></span></div>
      <span data-part="separator">:</span>
      <div data-part="item" data-type="seconds"><span data-part="item-value"></span></div>
    </div>
    <div data-part="control">
      <button data-part="action-trigger" data-action="start">Start</button>
      <button data-part="action-trigger" data-action="reset">Reset</button>
    </div>
  </div>
`
let mounted: MountResult<TimerController>
const setup = (html = FIXTURE) => mount<TimerController>(html, "zigzag-timer", TimerController)
afterEach(() => mounted?.teardown())
describe("TimerController", () => {
  it("renders the segments and starts not running", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("timer")
    expect(mounted.root.querySelectorAll('[data-part="item"]')).toHaveLength(2)
    expect(mounted.controller.running).toBe(false)
    // countdown from 60s → seconds segment shows a value
    const seconds = mounted.root.querySelector('[data-type="seconds"] [data-part="item-value"]')
    expect(seconds?.textContent).toBeTruthy()
  })
  it("starts and pauses via the api", async () => {
    mounted = await setup()
    mounted.controller.start()
    await tick()
    expect(mounted.controller.running).toBe(true)
    mounted.controller.pause()
    await tick()
    expect(mounted.controller.running).toBe(false)
  })
})
