import { afterEach, describe, expect, it } from "vitest"
import { ComboboxController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-combobox" data-part="root">
    <label data-part="label">Fruit</label>
    <div data-part="control">
      <input data-part="input" />
      <button data-part="trigger">v</button>
    </div>
    <div data-part="positioner">
      <ul data-part="content">
        <li data-part="item" data-value="apple"><span data-part="item-text">Apple</span></li>
        <li data-part="item" data-value="banana"><span data-part="item-text">Banana</span></li>
        <li data-part="item" data-value="cherry"><span data-part="item-text">Cherry</span></li>
      </ul>
    </div>
  </div>
`

let mounted: MountResult<ComboboxController>
const setup = (html = FIXTURE) => mount<ComboboxController>(html, "zigzag-combobox", ComboboxController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!
const item = (root: HTMLElement, value: string) =>
  root.querySelector<HTMLElement>(`[data-part="item"][data-value="${value}"]`)!

afterEach(() => mounted?.teardown())

describe("ComboboxController", () => {
  it("wires the input as a combobox", async () => {
    mounted = await setup()

    expect(part(mounted.root, "input").getAttribute("role")).toBe("combobox")
    expect(part(mounted.root, "content").getAttribute("role")).toBe("listbox")
    expect(mounted.controller.value).toEqual([])
  })

  it("filters items as you type", async () => {
    mounted = await setup()
    const input = part(mounted.root, "input") as HTMLInputElement

    // Combobox accepts input once focused (mirrors real interaction).
    input.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))
    input.value = "ban"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    await tick()

    expect(item(mounted.root, "banana").hidden).toBe(false)
    expect(item(mounted.root, "apple").hidden).toBe(true)
    expect(item(mounted.root, "cherry").hidden).toBe(true)
  })

  it("clears the filter when the input is emptied", async () => {
    mounted = await setup()
    const input = part(mounted.root, "input") as HTMLInputElement
    input.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))

    input.value = "ban"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    await tick()
    input.value = ""
    input.dispatchEvent(new Event("input", { bubbles: true }))
    await tick()

    expect(item(mounted.root, "apple").hidden).toBe(false)
    expect(item(mounted.root, "cherry").hidden).toBe(false)
  })

  it("selects a value programmatically and emits change", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zigzag-combobox:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.setValue(["cherry"])
    await tick()

    expect(mounted.controller.value).toEqual(["cherry"])
    expect(changes.at(-1)).toEqual(["cherry"])
  })
})
