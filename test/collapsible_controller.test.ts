import { afterEach, describe, expect, it } from "vitest"
import { CollapsibleController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-collapsible" data-part="root">
    <button data-part="trigger">Details <span data-part="indicator">v</span></button>
    <div data-part="content">Hidden details</div>
  </div>
`

let mounted: MountResult<CollapsibleController>
const setup = (html = FIXTURE) =>
  mount<CollapsibleController>(html, "zigzag-collapsible", CollapsibleController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("CollapsibleController", () => {
  it("starts closed and wires the trigger", async () => {
    mounted = await setup()

    expect(part(mounted.root, "trigger").getAttribute("aria-expanded")).toBe("false")
    expect(part(mounted.root, "trigger").getAttribute("aria-controls")).toBeTruthy()
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("toggles open when the trigger is clicked", async () => {
    mounted = await setup()

    part(mounted.root, "trigger").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "trigger").getAttribute("aria-expanded")).toBe("true")
    expect(part(mounted.root, "trigger").getAttribute("data-state")).toBe("open")
  })

  it("emits zigzag-collapsible:change with the open state", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zigzag-collapsible:change", (e) => {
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
        'data-controller="zigzag-collapsible"',
        'data-controller="zigzag-collapsible" data-zigzag-collapsible-open-value="true"',
      ),
    )
    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "trigger").getAttribute("aria-expanded")).toBe("true")
  })
})
