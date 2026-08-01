import { afterEach, describe, expect, it } from "vitest"
import { NumberInputController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-number-input" data-part="root"
       data-zigzag-number-input-value-value="3"
       data-zigzag-number-input-min-value="0"
       data-zigzag-number-input-max-value="10">
    <label data-part="label">Quantity</label>
    <div data-part="control">
      <button data-part="decrement-trigger">-</button>
      <input data-part="input" />
      <button data-part="increment-trigger">+</button>
    </div>
  </div>
`

let mounted: MountResult<NumberInputController>
const setup = (html = FIXTURE) =>
  mount<NumberInputController>(html, "zigzag-number-input", NumberInputController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

/** The steppers increment on pointer press, not click. */
function press(el: HTMLElement): void {
  el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, isPrimary: true }))
  el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0 }))
}

afterEach(() => mounted?.teardown())

describe("NumberInputController", () => {
  it("reflects the initial value on the input", async () => {
    mounted = await setup()
    const input = part(mounted.root, "input") as HTMLInputElement

    expect(mounted.element.getAttribute("data-scope")).toBe("number-input")
    expect(input.getAttribute("role")).toBe("spinbutton")
    expect(mounted.controller.value).toBe(3)
  })

  it("increments and decrements via the triggers", async () => {
    mounted = await setup()

    press(part(mounted.root, "increment-trigger"))
    await tick()
    expect(mounted.controller.value).toBe(4)

    press(part(mounted.root, "decrement-trigger"))
    await tick()
    expect(mounted.controller.value).toBe(3)
  })

  it("emits zigzag-number-input:change with the new value", async () => {
    mounted = await setup()
    const changes: number[] = []
    mounted.root.addEventListener("zigzag-number-input:change", (e) => {
      changes.push((e as CustomEvent).detail.valueAsNumber)
    })

    mounted.controller.setValue(7)
    await tick()

    expect(changes.at(-1)).toBe(7)
    expect(mounted.controller.value).toBe(7)
  })
})
