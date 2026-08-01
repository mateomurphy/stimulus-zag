import { afterEach, describe, expect, it } from "vitest"
import { CheckboxController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <label data-controller="zigzag-checkbox" data-part="root" data-zigzag-checkbox-name-value="terms">
    <input data-part="hidden-input" />
    <span data-part="control"><span data-part="indicator">check</span></span>
    <span data-part="label">I agree</span>
  </label>
`

let mounted: MountResult<CheckboxController>
const setup = (html = FIXTURE) =>
  mount<CheckboxController>(html, "zigzag-checkbox", CheckboxController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("CheckboxController", () => {
  it("renders an unchecked checkbox with a form-submittable input", async () => {
    mounted = await setup()
    const input = part(mounted.root, "hidden-input") as HTMLInputElement

    expect(part(mounted.root, "control").getAttribute("data-state")).toBe("unchecked")
    expect(input.getAttribute("type")).toBe("checkbox")
    expect(input.getAttribute("name")).toBe("terms")
    expect(mounted.controller.checked).toBe(false)
  })

  it("checks when the hidden input is activated", async () => {
    mounted = await setup()
    const input = part(mounted.root, "hidden-input") as HTMLInputElement

    input.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.checked).toBe(true)
    expect(part(mounted.root, "control").getAttribute("data-state")).toBe("checked")
  })

  it("emits zigzag-checkbox:change on toggle", async () => {
    mounted = await setup()
    const events: unknown[] = []
    mounted.root.addEventListener("zigzag-checkbox:change", (e) => {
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
        'data-controller="zigzag-checkbox"',
        'data-controller="zigzag-checkbox" data-zigzag-checkbox-checked-value="true"',
      ),
    )
    expect(mounted.controller.checked).toBe(true)
    expect(part(mounted.root, "control").getAttribute("data-state")).toBe("checked")
  })
})
