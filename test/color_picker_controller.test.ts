import { afterEach, describe, expect, it } from "vitest"
import { ColorPickerController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-color-picker" data-part="root"
       data-zigzag-color-picker-value-value="#ff0000"
       data-zigzag-color-picker-inline-value="true">
    <button data-part="trigger"><span data-part="value-text"></span></button>
    <div data-part="positioner">
      <div data-part="content">
        <div data-part="area"><div data-part="area-background"></div><div data-part="area-thumb"></div></div>
        <div data-part="channel-slider" data-channel="hue">
          <div data-part="channel-slider-track"></div>
          <div data-part="channel-slider-thumb"></div>
        </div>
        <input data-part="channel-input" data-channel="hex" />
      </div>
    </div>
    <input data-part="hidden-input" />
  </div>
`

let mounted: MountResult<ColorPickerController>
const setup = (html = FIXTURE) =>
  mount<ColorPickerController>(html, "zigzag-color-picker", ColorPickerController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("ColorPickerController", () => {
  it("reflects the initial color", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("color-picker")
    expect(mounted.controller.value.toLowerCase()).toBe("#ff0000")
  })

  it("wires channel slider and input parts", async () => {
    mounted = await setup()

    expect(part(mounted.root, "channel-slider").getAttribute("data-channel")).toBe("hue")
    // the hex channel input should carry the current value
    const input = part(mounted.root, "channel-input") as HTMLInputElement
    expect(input.value.toLowerCase()).toContain("ff0000")
  })

  it("updates via setValue and emits change", async () => {
    mounted = await setup()
    const changes: string[] = []
    mounted.root.addEventListener("zigzag-color-picker:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.setValue("#00ff00")
    await tick()

    expect(mounted.controller.value.toLowerCase()).toBe("#00ff00")
    expect(changes.at(-1)?.toLowerCase()).toBe("#00ff00")
  })
})
