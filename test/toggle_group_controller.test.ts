import { afterEach, describe, expect, it } from "vitest"
import { ToggleGroupController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-toggle-group" data-part="root" data-zigzag-toggle-group-multiple-value="true">
    <button data-part="item" data-value="bold">B</button>
    <button data-part="item" data-value="italic">I</button>
  </div>
`

let mounted: MountResult<ToggleGroupController>
const setup = (html = FIXTURE) =>
  mount<ToggleGroupController>(html, "zigzag-toggle-group", ToggleGroupController)

const item = (root: HTMLElement, value: string) =>
  root.querySelector<HTMLElement>(`[data-part="item"][data-value="${value}"]`)!

afterEach(() => mounted?.teardown())

describe("ToggleGroupController", () => {
  it("renders unpressed items", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("toggle-group")
    expect(item(mounted.root, "bold").getAttribute("data-state")).toBe("off")
    expect(mounted.controller.value).toEqual([])
  })

  it("toggles an item when clicked", async () => {
    mounted = await setup()

    item(mounted.root, "bold").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toEqual(["bold"])
    expect(item(mounted.root, "bold").getAttribute("data-state")).toBe("on")
  })

  it("emits zigzag-toggle-group:change with pressed values", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zigzag-toggle-group:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    item(mounted.root, "bold").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()
    item(mounted.root, "italic").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(changes.at(-1)).toEqual(["bold", "italic"])
  })

  it("honors the default-pressed value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        "data-zigzag-toggle-group-multiple-value=\"true\"",
        "data-zigzag-toggle-group-multiple-value=\"true\" data-zigzag-toggle-group-value-value='[\"italic\"]'",
      ),
    )
    expect(mounted.controller.value).toEqual(["italic"])
    expect(item(mounted.root, "italic").getAttribute("data-state")).toBe("on")
  })
})
