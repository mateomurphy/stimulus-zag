import { afterEach, describe, expect, it } from "vitest"
import { CarouselController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-carousel" data-part="root">
    <div data-part="control">
      <button data-part="prev-trigger">prev</button>
      <button data-part="next-trigger">next</button>
    </div>
    <div data-part="item-group">
      <div data-part="item">A</div>
      <div data-part="item">B</div>
      <div data-part="item">C</div>
    </div>
    <div data-part="indicator-group" data-zigzag-carousel-target="indicators"></div>
    <template data-zigzag-carousel-target="indicatorTemplate"><button data-part="indicator"></button></template>
  </div>
`

let mounted: MountResult<CarouselController>
const setup = (html = FIXTURE) => mount<CarouselController>(html, "zigzag-carousel", CarouselController)

afterEach(() => mounted?.teardown())

describe("CarouselController", () => {
  it("wires slides and renders an indicator per page", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("carousel")
    const items = mounted.root.querySelectorAll('[data-part="item"]')
    expect(items).toHaveLength(3)
    items.forEach((item, i) => expect(item.getAttribute("data-index")).toBe(String(i)))

    // 3 slides, 1 per page → 3 indicators
    expect(mounted.root.querySelectorAll('[data-part="indicator"]')).toHaveLength(3)
    expect(mounted.controller.page).toBe(0)
  })

  it("changes page and emits change when an indicator is clicked", async () => {
    mounted = await setup()
    const changes: number[] = []
    mounted.root.addEventListener("zigzag-carousel:change", (e) => {
      changes.push((e as CustomEvent).detail.page)
    })

    const indicators = mounted.root.querySelectorAll<HTMLElement>('[data-part="indicator"]')
    indicators[2]!.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.page).toBe(2)
    expect(changes.at(-1)).toBe(2)
  })

  it("advances programmatically", async () => {
    mounted = await setup()

    mounted.controller.scrollTo(1)
    await tick()

    expect(mounted.controller.page).toBe(1)
  })
})
