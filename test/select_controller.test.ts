import { afterEach, describe, expect, it } from "vitest"
import { SelectController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-select" data-part="root" data-zigzag-select-name-value="fruit">
    <label data-part="label">Fruit</label>
    <button data-part="trigger">
      <span data-part="value-text">Pick one</span>
      <span data-part="indicator">v</span>
    </button>
    <div data-part="positioner">
      <ul data-part="content">
        <li data-part="item" data-value="apple"><span data-part="item-text">Apple</span></li>
        <li data-part="item" data-value="banana"><span data-part="item-text">Banana</span></li>
        <li data-part="item" data-value="cherry"><span data-part="item-text">Cherry</span></li>
      </ul>
    </div>
    <select data-part="hidden-select"></select>
  </div>
`

let mounted: MountResult<SelectController>
const setup = (html = FIXTURE) => mount<SelectController>(html, "zigzag-select", SelectController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("SelectController", () => {
  it("wires the trigger and builds the hidden select options", async () => {
    mounted = await setup()

    expect(part(mounted.root, "trigger").getAttribute("aria-controls")).toBeTruthy()
    expect(part(mounted.root, "content").getAttribute("role")).toBe("listbox")

    const options = mounted.root.querySelectorAll('[data-part="hidden-select"] option')
    expect(Array.from(options).map((o) => (o as HTMLOptionElement).value)).toEqual([
      "apple",
      "banana",
      "cherry",
    ])
  })

  it("opens when the trigger is clicked", async () => {
    mounted = await setup()

    part(mounted.root, "trigger").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "content").getAttribute("data-state")).toBe("open")
  })

  it("selects a value programmatically and reflects it into the hidden select", async () => {
    mounted = await setup()

    mounted.controller.setValue(["banana"])
    await tick()

    expect(mounted.controller.value).toEqual(["banana"])
    expect(mounted.controller.valueAsString).toBe("Banana")
    const selected = mounted.root.querySelector<HTMLSelectElement>('[data-part="hidden-select"]')!
    expect(selected.value).toBe("banana")
  })

  it("selects when an item is clicked and emits change", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zigzag-select:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.open()
    await tick()
    mounted.root
      .querySelector<HTMLElement>('[data-part="item"][data-value="cherry"]')!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toEqual(["cherry"])
    expect(changes.at(-1)).toEqual(["cherry"])
  })
})
