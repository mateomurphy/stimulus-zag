import { afterEach, describe, expect, it } from "vitest"
import { CarouselController } from "../src/index"
import { mount, waitFor, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-carousel" data-part="root">
    <div data-part="control">
      <button data-part="prev-trigger">prev</button>
      <button data-part="next-trigger">next</button>
    </div>
    <div data-part="item-group">
      <div data-part="item">A</div>
      <div data-part="item">B</div>
      <div data-part="item">C</div>
    </div>
    <div data-part="indicator-group" data-zag-carousel-target="indicators"></div>
    <template data-zag-carousel-target="indicatorTemplate"><button data-part="indicator"></button></template>
  </div>
`

const SLIDE_WIDTH = 300
const SLIDE_HEIGHT = 100

/**
 * happy-dom has no layout, so every rect is 0×0 and Zag measures a single scroll
 * snap point (one page, no navigation). Fake enough geometry for three slides in
 * a one-slide-wide viewport, and make `scrollTo` move `scrollLeft` the way a
 * browser would.
 */
function fakeLayout(root: HTMLElement): void {
  const group = root.querySelector<HTMLElement>('[data-part="item-group"]')!
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-part="item"]'))

  setRect(group, 0, SLIDE_WIDTH)
  define(group, "scrollWidth", SLIDE_WIDTH * items.length)
  define(group, "scrollHeight", SLIDE_HEIGHT)
  define(group, "scrollLeft", 0, true)
  group.scrollTo = ((options: ScrollToOptions) => {
    group.scrollLeft = options.left ?? group.scrollLeft
  }) as HTMLElement["scrollTo"]

  items.forEach((item, index) => setRect(item, index * SLIDE_WIDTH, SLIDE_WIDTH))
}

function setRect(element: HTMLElement, left: number, width: number): void {
  define(element, "offsetWidth", width)
  define(element, "offsetHeight", SLIDE_HEIGHT)
  element.getBoundingClientRect = () =>
    ({
      x: left,
      y: 0,
      left,
      right: left + width,
      top: 0,
      bottom: SLIDE_HEIGHT,
      width,
      height: SLIDE_HEIGHT,
    }) as DOMRect
}

function define(element: HTMLElement, property: string, value: unknown, writable = false): void {
  Object.defineProperty(element, property, { value, writable, configurable: true })
}

let mounted: MountResult<CarouselController>
const setup = (html = FIXTURE) =>
  mount<CarouselController>(html, "zag-carousel", CarouselController, fakeLayout)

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
    mounted.root.addEventListener("zag-carousel:change", (e) => {
      changes.push((e as CustomEvent).detail.page)
    })

    const indicators = mounted.root.querySelectorAll<HTMLElement>('[data-part="indicator"]')
    indicators[2]!.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await waitFor(() => mounted.controller.page === 2)

    expect(mounted.controller.page).toBe(2)
    expect(changes.at(-1)).toBe(2)
  })

  it("advances programmatically", async () => {
    mounted = await setup()

    mounted.controller.scrollTo(1)
    await waitFor(() => mounted.controller.page === 1)

    expect(mounted.controller.page).toBe(1)
  })
})
