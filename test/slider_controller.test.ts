import { afterEach, describe, expect, it } from "vitest"
import { SliderController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-slider" data-part="root" data-zigzag-slider-value-value="[40]">
    <label data-part="label">Volume</label>
    <div data-part="control">
      <div data-part="track"><div data-part="range"></div></div>
      <div data-part="thumb"><input data-part="hidden-input" /></div>
    </div>
  </div>
`

let mounted: MountResult<SliderController>
const setup = (html = FIXTURE) => mount<SliderController>(html, "zigzag-slider", SliderController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("SliderController", () => {
  it("reflects the initial value on the thumb", async () => {
    mounted = await setup()
    const thumb = part(mounted.root, "thumb")

    expect(mounted.element.getAttribute("data-scope")).toBe("slider")
    expect(thumb.getAttribute("role")).toBe("slider")
    expect(thumb.getAttribute("aria-valuenow")).toBe("40")
    expect(mounted.controller.value).toEqual([40])
  })

  it("updates when setValue is called", async () => {
    mounted = await setup()

    mounted.controller.setValue([70])
    await tick()

    expect(mounted.controller.value).toEqual([70])
    expect(part(mounted.root, "thumb").getAttribute("aria-valuenow")).toBe("70")
  })

  it("emits zigzag-slider:change with the values", async () => {
    mounted = await setup()
    const changes: number[][] = []
    mounted.root.addEventListener("zigzag-slider:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.setValue([55])
    await tick()

    expect(changes.at(-1)).toEqual([55])
  })

  it("supports two thumbs for a range", async () => {
    mounted = await setup(`
      <div data-controller="zigzag-slider" data-part="root" data-zigzag-slider-value-value="[20,80]">
        <div data-part="control">
          <div data-part="track"><div data-part="range"></div></div>
          <div data-part="thumb"><input data-part="hidden-input" /></div>
          <div data-part="thumb"><input data-part="hidden-input" /></div>
        </div>
      </div>
    `)
    const thumbs = mounted.root.querySelectorAll('[data-part="thumb"]')

    expect(mounted.controller.value).toEqual([20, 80])
    expect(thumbs[0]!.getAttribute("aria-valuenow")).toBe("20")
    expect(thumbs[1]!.getAttribute("aria-valuenow")).toBe("80")
  })
})
