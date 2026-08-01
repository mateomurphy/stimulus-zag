import { afterEach, describe, expect, it } from "vitest"
import { EditableController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-editable" data-part="root" data-zigzag-editable-value-value="Ada">
    <label data-part="label">Name</label>
    <div data-part="area">
      <span data-part="preview"></span>
      <input data-part="input" />
    </div>
    <div data-part="control">
      <button data-part="edit-trigger">Edit</button>
      <button data-part="submit-trigger">Save</button>
      <button data-part="cancel-trigger">Cancel</button>
    </div>
  </div>
`

let mounted: MountResult<EditableController>
const setup = (html = FIXTURE) => mount<EditableController>(html, "zigzag-editable", EditableController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("EditableController", () => {
  it("starts in preview mode showing the value", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("editable")
    expect(mounted.controller.value).toBe("Ada")
    expect(mounted.controller.editing).toBe(false)
    expect(part(mounted.root, "preview").textContent).toContain("Ada")
  })

  it("enters edit mode via edit()", async () => {
    mounted = await setup()

    mounted.controller.edit()
    await tick()

    expect(mounted.controller.editing).toBe(true)
    expect(part(mounted.root, "input").hasAttribute("hidden")).toBe(false)
  })

  it("commits a new value and emits change + commit", async () => {
    mounted = await setup()
    const changes: string[] = []
    const commits: string[] = []
    mounted.root.addEventListener("zigzag-editable:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })
    mounted.root.addEventListener("zigzag-editable:commit", (e) => {
      commits.push((e as CustomEvent).detail.value)
    })

    mounted.controller.edit()
    await tick()
    mounted.controller.setValue("Grace")
    await tick()
    mounted.controller.submit()
    await tick()

    expect(mounted.controller.value).toBe("Grace")
    expect(mounted.controller.editing).toBe(false)
    expect(changes).toContain("Grace")
    expect(commits.at(-1)).toBe("Grace")
  })
})
