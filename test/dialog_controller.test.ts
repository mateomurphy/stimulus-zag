import { afterEach, describe, expect, it } from "vitest"
import { DialogController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-dialog">
    <button data-part="trigger">Open</button>
    <div data-part="backdrop" hidden></div>
    <div data-part="positioner" hidden>
      <div data-part="content" hidden>
        <h2 data-part="title">Confirm</h2>
        <p data-part="description">Are you sure?</p>
        <button data-part="close-trigger">Close</button>
      </div>
    </div>
  </div>
`

let mounted: MountResult<DialogController>
const setup = (html = FIXTURE) => mount<DialogController>(html, "zag-dialog", DialogController)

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

  it("toggles the positioner's hidden state so it can't swallow clicks while closed", async () => {
    mounted = await setup()
    const positioner = part(mounted.root, "positioner")

    expect(positioner.hasAttribute("hidden")).toBe(true)
    expect(positioner.getAttribute("data-state")).toBe("closed")

    mounted.controller.open()
    await tick()

    expect(positioner.hasAttribute("hidden")).toBe(false)
    expect(positioner.getAttribute("data-state")).toBe("open")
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

  it("emits zag-dialog:change on open and close", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zag-dialog:change", (e) => {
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
        'data-controller="zag-dialog"',
        'data-controller="zag-dialog" data-zag-dialog-open-value="true"',
      ),
    )
    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(false)
  })
})
