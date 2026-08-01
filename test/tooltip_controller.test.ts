import { afterEach, describe, expect, it } from "vitest"
import { TooltipController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <span data-controller="zigzag-tooltip" data-zigzag-tooltip-open-delay-value="0">
    <button data-part="trigger">Hover me</button>
    <div data-part="positioner">
      <div data-part="content">Helpful hint</div>
    </div>
  </span>
`

let mounted: MountResult<TooltipController>
const setup = (html = FIXTURE) => mount<TooltipController>(html, "zigzag-tooltip", TooltipController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("TooltipController", () => {
  it("wires the trigger and hides content while closed", async () => {
    mounted = await setup()

    // Zag gives the trigger a stable id and only links aria-describedby while open.
    expect(part(mounted.root, "trigger").id).toBeTruthy()
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(true)
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("opens and closes programmatically", async () => {
    mounted = await setup()

    mounted.controller.open()
    await tick()
    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "content").getAttribute("role")).toBe("tooltip")
    expect(part(mounted.root, "content").getAttribute("data-state")).toBe("open")
    // aria-describedby is wired once the tooltip is visible.
    expect(part(mounted.root, "trigger").getAttribute("aria-describedby")).toBeTruthy()

    mounted.controller.close()
    await tick()
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("emits zigzag-tooltip:change on open and close", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zigzag-tooltip:change", (e) => {
      events.push((e as CustomEvent).detail.open)
    })

    mounted.controller.open()
    await tick()
    mounted.controller.close()
    await tick()

    expect(events).toEqual([true, false])
  })
})
