import { afterEach, describe, expect, it } from "vitest"
import { SplitterController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-splitter" data-part="root" data-zag-splitter-size-value="[50,50]">
    <div data-part="panel" data-panel-id="a">A</div>
    <div data-part="resize-trigger" data-id="a:b"></div>
    <div data-part="panel" data-panel-id="b">B</div>
  </div>
`

let mounted: MountResult<SplitterController>
const setup = (html = FIXTURE) =>
  mount<SplitterController>(html, "zag-splitter", SplitterController)

afterEach(() => mounted?.teardown())

describe("SplitterController", () => {
  it("wires panels and the resize trigger", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("splitter")
    const panels = mounted.root.querySelectorAll('[data-part="panel"]')
    expect(panels).toHaveLength(2)
    expect(mounted.root.querySelector('[data-part="resize-trigger"]')?.getAttribute("role")).toBe(
      "separator",
    )
  })

  it("reports and sets sizes", async () => {
    mounted = await setup()

    expect(mounted.controller.sizes).toEqual([50, 50])

    mounted.controller.setSizes([70, 30])
    await tick()

    expect(mounted.controller.sizes).toEqual([70, 30])
  })
})
