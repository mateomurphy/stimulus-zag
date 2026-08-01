import { afterEach, describe, expect, it } from "vitest"
import { PinInputController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-pin-input" data-part="root" data-zigzag-pin-input-otp-value="true">
    <label data-part="label">Code</label>
    <div data-part="control">
      <input data-part="input" />
      <input data-part="input" />
      <input data-part="input" />
      <input data-part="input" />
    </div>
    <input data-part="hidden-input" />
  </div>
`

let mounted: MountResult<PinInputController>
const setup = (html = FIXTURE) => mount<PinInputController>(html, "zigzag-pin-input", PinInputController)

const inputs = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLInputElement>('[data-part="input"]'))

afterEach(() => mounted?.teardown())

describe("PinInputController", () => {
  it("renders the fields derived from the DOM count", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("pin-input")
    expect(inputs(mounted.root)).toHaveLength(4)
    expect(mounted.controller.value).toBe("")
  })

  it("sets and clears the value programmatically", async () => {
    mounted = await setup()

    mounted.controller.setValue("1234")
    await tick()
    expect(mounted.controller.value).toBe("1234")

    mounted.controller.clear()
    await tick()
    expect(mounted.controller.value).toBe("")
  })

  it("emits change and complete events", async () => {
    mounted = await setup()
    const changes: string[] = []
    const completes: string[] = []
    mounted.root.addEventListener("zigzag-pin-input:change", (e) => {
      changes.push((e as CustomEvent).detail.valueAsString)
    })
    mounted.root.addEventListener("zigzag-pin-input:complete", (e) => {
      completes.push((e as CustomEvent).detail.valueAsString)
    })

    mounted.controller.setValue("1234")
    await tick()

    expect(changes.at(-1)).toBe("1234")
    expect(completes).toContain("1234")
  })

  it("honors the default value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-part="root"',
        "data-part=\"root\" data-zigzag-pin-input-value-value='[\"9\",\"9\"]'",
      ),
    )
    expect(mounted.controller.value).toBe("99")
  })
})
