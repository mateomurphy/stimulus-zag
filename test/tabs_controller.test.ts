import { afterEach, describe, expect, it } from "vitest"
import { TabsController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-tabs" data-part="root" data-zigzag-tabs-value-value="account">
    <div data-part="list">
      <button data-part="trigger" data-value="account">Account</button>
      <button data-part="trigger" data-value="billing">Billing</button>
    </div>
    <div data-part="content" data-value="account">Account panel</div>
    <div data-part="content" data-value="billing">Billing panel</div>
  </div>
`

let mounted: MountResult<TabsController>
const setup = (html = FIXTURE) => mount<TabsController>(html, "zigzag-tabs", TabsController)

afterEach(() => mounted?.teardown())

const trigger = (root: HTMLElement, value: string) =>
  root.querySelector<HTMLElement>(`[data-part="trigger"][data-value="${value}"]`)!

describe("TabsController", () => {
  it("wires tab/tabpanel roles and the default selection", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("tabs")
    expect(trigger(mounted.root, "account").getAttribute("role")).toBe("tab")
    expect(trigger(mounted.root, "account").getAttribute("aria-selected")).toBe("true")
    expect(trigger(mounted.root, "billing").getAttribute("aria-selected")).toBe("false")

    const panels = mounted.root.querySelectorAll('[data-part="content"]')
    panels.forEach((p) => expect(p.getAttribute("role")).toBe("tabpanel"))
  })

  it("selects a tab when its trigger is clicked", async () => {
    mounted = await setup()

    trigger(mounted.root, "billing").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.value).toBe("billing")
    expect(trigger(mounted.root, "billing").getAttribute("aria-selected")).toBe("true")
    expect(trigger(mounted.root, "account").getAttribute("aria-selected")).toBe("false")
  })

  it("emits zigzag-tabs:change with the selected value", async () => {
    mounted = await setup()
    const changes: string[] = []
    mounted.root.addEventListener("zigzag-tabs:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    trigger(mounted.root, "billing").dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(changes.at(-1)).toBe("billing")
  })

  it("selects programmatically via select()", async () => {
    mounted = await setup()

    mounted.controller.select("billing")
    await tick()

    expect(mounted.controller.value).toBe("billing")
    expect(trigger(mounted.root, "billing").getAttribute("aria-selected")).toBe("true")
  })
})
