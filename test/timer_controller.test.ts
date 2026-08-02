import { afterEach, describe, expect, it } from "vitest"
import { TimerController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zag-timer" data-part="root" data-zag-timer-start-ms-value="60000" data-zag-timer-countdown-value="true">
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
const setup = (html = FIXTURE) => mount<TimerController>(html, "zag-timer", TimerController)
const segment = (root: HTMLElement, type: string) =>
  root.querySelector(`[data-type="${type}"] [data-part="item-value"]`)?.textContent
afterEach(() => mounted?.teardown())
describe("TimerController", () => {
  it("renders the segments and starts not running", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("timer")
    expect(mounted.root.querySelectorAll('[data-part="item"]')).toHaveLength(2)
    expect(mounted.controller.running).toBe(false)
    // countdown from 60s → 01:00 on the clock before it runs
    expect(segment(mounted.root, "minutes")).toBe("01")
    expect(segment(mounted.root, "seconds")).toBe("00")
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
  it("keeps running past the first tick", async () => {
    mounted = await setup()
    const completes: Event[] = []
    mounted.root.addEventListener("zag-timer:complete", (event) => completes.push(event))

    mounted.controller.start()
    // A countdown whose start time is already at the target completes on its
    // first tick, so wait past one interval before believing it is running.
    await new Promise((resolve) => setTimeout(resolve, 1200))

    expect(completes).toHaveLength(0)
    expect(mounted.controller.running).toBe(true)
  })
})
