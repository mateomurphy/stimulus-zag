import { afterEach, describe, expect, it } from "vitest"
import { TagsInputController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-tags-input" data-part="root"
       data-zigzag-tags-input-name-value="labels"
       data-zigzag-tags-input-value-value='["bug","ui"]'>
    <label data-part="label">Labels</label>
    <div data-part="control">
      <template data-zigzag-tags-input-target="itemTemplate">
        <span data-part="item">
          <div data-part="item-preview">
            <span data-part="item-text"></span>
            <button data-part="item-delete-trigger">x</button>
          </div>
          <input data-part="item-input" />
        </span>
      </template>
      <input data-part="input" />
    </div>
    <input data-part="hidden-input" />
  </div>
`

let mounted: MountResult<TagsInputController>
const setup = (html = FIXTURE) => mount<TagsInputController>(html, "zigzag-tags-input", TagsInputController)

const tags = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[data-part="item"]'))

afterEach(() => mounted?.teardown())

describe("TagsInputController", () => {
  it("renders a tag per value from the template", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("tags-input")
    expect(mounted.controller.value).toEqual(["bug", "ui"])
    expect(tags(mounted.root).map((t) => t.querySelector('[data-part="item-text"]')?.textContent)).toEqual([
      "bug",
      "ui",
    ])
  })

  it("adds a tag via add()", async () => {
    mounted = await setup()

    mounted.controller.add("urgent")
    await tick()

    expect(mounted.controller.value).toEqual(["bug", "ui", "urgent"])
    expect(tags(mounted.root)).toHaveLength(3)
  })

  it("removes a tag when its delete trigger is clicked", async () => {
    mounted = await setup()

    const firstDelete = mounted.root.querySelector<HTMLElement>('[data-part="item-delete-trigger"]')!
    firstDelete.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toEqual(["ui"])
    expect(tags(mounted.root)).toHaveLength(1)
  })

  it("emits zigzag-tags-input:change when tags change", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zigzag-tags-input:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.add("new")
    await tick()

    expect(changes.at(-1)).toEqual(["bug", "ui", "new"])
  })
})
