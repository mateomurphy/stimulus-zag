import { afterEach, describe, expect, it } from "vitest"
import { ClipboardController } from "../src/index"
import { mount, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-clipboard" data-part="root" data-zigzag-clipboard-value-value="npm install zigzag">
    <label data-part="label">Install</label>
    <div data-part="control">
      <input data-part="input" />
      <button data-part="trigger"><span data-part="indicator">Copy</span></button>
    </div>
  </div>
`

let mounted: MountResult<ClipboardController>
const setup = (html = FIXTURE) => mount<ClipboardController>(html, "zigzag-clipboard", ClipboardController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("ClipboardController", () => {
  it("reflects the value onto the input", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("clipboard")
    expect((part(mounted.root, "input") as HTMLInputElement).value).toBe("npm install zigzag")
    expect(mounted.controller.value).toBe("npm install zigzag")
    expect(mounted.controller.copied).toBe(false)
  })

  it("updates the value via setValue", async () => {
    mounted = await setup()

    mounted.controller.setValue("yarn add zigzag")
    // wait for the machine to re-render
    await new Promise((r) => setTimeout(r, 0))

    expect(mounted.controller.value).toBe("yarn add zigzag")
    expect((part(mounted.root, "input") as HTMLInputElement).value).toBe("yarn add zigzag")
  })

  it("exposes a callable copy()", async () => {
    mounted = await setup()
    expect(() => mounted.controller.copy()).not.toThrow()
  })
})
