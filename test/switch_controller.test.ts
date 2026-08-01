import { afterEach, describe, expect, it } from "vitest"
import { SwitchController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <label data-controller="zigzag-switch" data-part="root" data-zigzag-switch-name-value="notify">
    <input data-part="hidden-input" />
    <span data-part="control"><span data-part="thumb"></span></span>
    <span data-part="label">Notifications</span>
  </label>
`

let mounted: MountResult<SwitchController>
const setup = (html = FIXTURE) => mount<SwitchController>(html, "zigzag-switch", SwitchController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("SwitchController", () => {
  it("renders an unchecked switch with a form-submittable input", async () => {
    mounted = await setup()
    const control = part(mounted.root, "control")
    const input = part(mounted.root, "hidden-input") as HTMLInputElement

    expect(control.getAttribute("data-state")).toBe("unchecked")
    expect(input.getAttribute("type")).toBe("checkbox")
    expect(input.getAttribute("name")).toBe("notify")
    expect(input.getAttribute("value")).toBe("on")
    expect(mounted.controller.checked).toBe(false)
  })

  it("toggles when the hidden input is activated", async () => {
    mounted = await setup()
    const input = part(mounted.root, "hidden-input") as HTMLInputElement

    // happy-dom toggles the native checkbox on click; Zag reads the new value.
    input.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.checked).toBe(true)
    expect(part(mounted.root, "control").getAttribute("data-state")).toBe("checked")
  })

  it("emits zigzag-switch:change on toggle", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zigzag-switch:change", (e) => {
      events.push((e as CustomEvent).detail.checked)
    })

    mounted.controller.toggle()
    await tick()
    mounted.controller.toggle()
    await tick()

    expect(events).toEqual([true, false])
  })

  it("honors the default-checked value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zigzag-switch"',
        'data-controller="zigzag-switch" data-zigzag-switch-checked-value="true"',
      ),
    )
    expect(mounted.controller.checked).toBe(true)
    expect(part(mounted.root, "control").getAttribute("data-state")).toBe("checked")
  })
})
