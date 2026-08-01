import { afterEach, describe, expect, it } from "vitest"
import { DialogController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-dialog">
    <button data-part="trigger">Open</button>
    <div data-part="backdrop"></div>
    <div data-part="positioner">
      <div data-part="content">
        <h2 data-part="title">Confirm</h2>
        <p data-part="description">Are you sure?</p>
        <button data-part="close-trigger">Close</button>
      </div>
    </div>
  </div>
`

let mounted: MountResult<DialogController>
const setup = (html = FIXTURE) => mount<DialogController>(html, "zigzag-dialog", DialogController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("DialogController", () => {
  it("wires the trigger and hides content while closed", async () => {
    mounted = await setup()

    expect(part(mounted.root, "trigger").getAttribute("aria-haspopup")).toBe("dialog")
    expect(part(mounted.root, "content").getAttribute("role")).toBe("dialog")
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(true)
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("opens when the trigger is clicked", async () => {
    mounted = await setup()

    part(mounted.root, "trigger").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "content").getAttribute("data-state")).toBe("open")
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(false)
  })

  it("closes via the close trigger", async () => {
    mounted = await setup()
    mounted.controller.open()
    await tick()

    part(mounted.root, "close-trigger").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.isOpen).toBe(false)
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(true)
  })

  it("emits zigzag-dialog:change on open and close", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zigzag-dialog:change", (e) => {
      events.push((e as CustomEvent).detail.open)
    })

    mounted.controller.open()
    await tick()
    mounted.controller.close()
    await tick()

    expect(events).toEqual([true, false])
  })

  it("honors the default-open value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zigzag-dialog"',
        'data-controller="zigzag-dialog" data-zigzag-dialog-open-value="true"',
      ),
    )
    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(false)
  })
})
