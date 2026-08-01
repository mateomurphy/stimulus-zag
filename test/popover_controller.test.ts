import { afterEach, describe, expect, it } from "vitest"
import { PopoverController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-popover">
    <button data-part="trigger">Details</button>
    <div data-part="positioner">
      <div data-part="content">
        <h3 data-part="title">More info</h3>
        <p data-part="description">Some details here.</p>
        <button data-part="close-trigger">Close</button>
      </div>
    </div>
  </div>
`

let mounted: MountResult<PopoverController>
const setup = (html = FIXTURE) => mount<PopoverController>(html, "zigzag-popover", PopoverController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("PopoverController", () => {
  it("wires the trigger and hides content while closed", async () => {
    mounted = await setup()

    expect(part(mounted.root, "trigger").getAttribute("aria-controls")).toBeTruthy()
    expect(part(mounted.root, "trigger").getAttribute("aria-expanded")).toBe("false")
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(true)
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("opens when the trigger is clicked", async () => {
    mounted = await setup()

    part(mounted.root, "trigger").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "trigger").getAttribute("aria-expanded")).toBe("true")
    expect(part(mounted.root, "content").getAttribute("data-state")).toBe("open")
  })

  it("closes via the close trigger", async () => {
    mounted = await setup()
    mounted.controller.open()
    await tick()

    part(mounted.root, "close-trigger").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.isOpen).toBe(false)
  })

  it("emits zigzag-popover:change on open and close", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zigzag-popover:change", (e) => {
      events.push((e as CustomEvent).detail.open)
    })

    mounted.controller.open()
    await tick()
    mounted.controller.close()
    await tick()

    expect(events).toEqual([true, false])
  })
})
