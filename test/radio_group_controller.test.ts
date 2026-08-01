import { afterEach, describe, expect, it } from "vitest"
import { RadioGroupController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-radio-group" data-part="root" data-zigzag-radio-group-name-value="plan">
    <span data-part="label">Plan</span>
    <label data-part="item" data-value="basic">
      <input data-part="item-hidden-input" />
      <span data-part="item-control"></span>
      <span data-part="item-text">Basic</span>
    </label>
    <label data-part="item" data-value="pro">
      <input data-part="item-hidden-input" />
      <span data-part="item-control"></span>
      <span data-part="item-text">Pro</span>
    </label>
  </div>
`

let mounted: MountResult<RadioGroupController>
const setup = (html = FIXTURE) =>
  mount<RadioGroupController>(html, "zigzag-radio-group", RadioGroupController)

const itemInput = (root: HTMLElement, value: string) =>
  root.querySelector<HTMLInputElement>(`[data-value="${value}"] [data-part="item-hidden-input"]`)!

afterEach(() => mounted?.teardown())

describe("RadioGroupController", () => {
  it("renders radio inputs sharing the group name", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("radio-group")
    expect(itemInput(mounted.root, "basic").getAttribute("type")).toBe("radio")
    expect(itemInput(mounted.root, "basic").getAttribute("name")).toBe("plan")
    expect(itemInput(mounted.root, "pro").getAttribute("name")).toBe("plan")
    expect(mounted.controller.value).toBeNull()
  })

  it("selects an item when its input is activated", async () => {
    mounted = await setup()

    itemInput(mounted.root, "pro").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toBe("pro")
    const control = mounted.root.querySelector('[data-value="pro"] [data-part="item-control"]')!
    expect(control.getAttribute("data-state")).toBe("checked")
  })

  it("emits zigzag-radio-group:change with the selected value", async () => {
    mounted = await setup()
    const changes: (string | null)[] = []
    mounted.root.addEventListener("zigzag-radio-group:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    mounted.controller.select("pro")
    await tick()

    expect(changes.at(-1)).toBe("pro")
  })

  it("honors the default-selected value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zigzag-radio-group"',
        'data-controller="zigzag-radio-group" data-zigzag-radio-group-value-value="pro"',
      ),
    )
    expect(mounted.controller.value).toBe("pro")
  })
})
