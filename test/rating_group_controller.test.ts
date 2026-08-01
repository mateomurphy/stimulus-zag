import { afterEach, describe, expect, it } from "vitest"
import { RatingGroupController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-rating-group" data-part="root" data-zigzag-rating-group-name-value="rating">
    <span data-part="label">Rate us</span>
    <div data-part="control">
      <span data-part="item">*</span>
      <span data-part="item">*</span>
      <span data-part="item">*</span>
      <span data-part="item">*</span>
      <span data-part="item">*</span>
    </div>
    <input data-part="hidden-input" />
  </div>
`

let mounted: MountResult<RatingGroupController>
const setup = (html = FIXTURE) =>
  mount<RatingGroupController>(html, "zigzag-rating-group", RatingGroupController)

const items = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[data-part="item"]'))

afterEach(() => mounted?.teardown())

describe("RatingGroupController", () => {
  it("renders the configured number of items", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("rating-group")
    expect(items(mounted.root)).toHaveLength(5)
    expect(mounted.controller.value).toBe(0)
  })

  it("sets the rating when an item is clicked", async () => {
    mounted = await setup()

    items(mounted.root)[2]!.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toBe(3)
  })

  it("emits zigzag-rating-group:change with the value", async () => {
    mounted = await setup()
    const changes: number[] = []
    mounted.root.addEventListener("zigzag-rating-group:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.setValue(4)
    await tick()

    expect(changes.at(-1)).toBe(4)
  })

  it("honors the default value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zigzag-rating-group"',
        'data-controller="zigzag-rating-group" data-zigzag-rating-group-value-value="2"',
      ),
    )
    expect(mounted.controller.value).toBe(2)
  })
})
