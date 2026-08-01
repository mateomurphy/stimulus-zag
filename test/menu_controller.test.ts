import { afterEach, describe, expect, it } from "vitest"
import { mountMenu, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-menu" id="edit-menu">
    <button data-part="trigger">
      Options <span data-part="indicator">v</span>
    </button>
    <div data-part="positioner">
      <div data-part="content">
        <button data-part="item" data-value="edit">Edit</button>
        <button data-part="item" data-value="duplicate">Duplicate</button>
        <hr data-part="separator" />
        <button data-part="item" data-value="delete" data-disabled>Delete</button>
      </div>
    </div>
  </div>
`

let mounted: MountResult

afterEach(() => mounted?.teardown())

describe("MenuController", () => {
  it("wires accessible attributes onto the trigger on connect", async () => {
    mounted = await mountMenu(FIXTURE)
    const trigger = mounted.root.querySelector('[data-part="trigger"]')!

    expect(trigger.getAttribute("aria-haspopup")).toBe("menu")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(trigger.getAttribute("aria-controls")).toBe("menu:edit-menu:content")
    expect(trigger.getAttribute("data-scope")).toBe("menu")
  })

  it("derives Zag ids from the element id", async () => {
    mounted = await mountMenu(FIXTURE)
    const content = mounted.root.querySelector('[data-part="content"]')!
    expect(content.id).toBe("menu:edit-menu:content")
  })

  it("wires menu roles onto content and items", async () => {
    mounted = await mountMenu(FIXTURE)
    const content = mounted.root.querySelector('[data-part="content"]')!
    const items = mounted.root.querySelectorAll('[data-part="item"]')

    expect(content.getAttribute("role")).toBe("menu")
    items.forEach((item) => expect(item.getAttribute("role")).toBe("menuitem"))
  })

  it("hides the content while closed", async () => {
    mounted = await mountMenu(FIXTURE)
    const content = mounted.root.querySelector('[data-part="content"]')!

    expect(content.hasAttribute("hidden")).toBe(true)
    expect(content.getAttribute("data-state")).toBe("closed")
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("opens and closes programmatically, reflecting state into the DOM", async () => {
    mounted = await mountMenu(FIXTURE)
    const trigger = mounted.root.querySelector('[data-part="trigger"]')!
    const content = mounted.root.querySelector('[data-part="content"]')!

    mounted.controller.open()
    await tick()

    expect(mounted.controller.isOpen).toBe(true)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(content.getAttribute("data-state")).toBe("open")
    expect(content.hasAttribute("hidden")).toBe(false)

    mounted.controller.close()
    await tick()

    expect(mounted.controller.isOpen).toBe(false)
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(content.hasAttribute("hidden")).toBe(true)
  })

  it("marks disabled items and leaves enabled items actionable", async () => {
    mounted = await mountMenu(FIXTURE)
    const disabled = mounted.root.querySelector('[data-value="delete"]')!
    const enabled = mounted.root.querySelector('[data-value="edit"]')!

    expect(disabled.getAttribute("data-disabled")).toBe("")
    expect(enabled.hasAttribute("data-disabled")).toBe(false)
  })

  it("emits zigzag-menu:select with the chosen value when an item is clicked", async () => {
    mounted = await mountMenu(FIXTURE)
    const selected: string[] = []
    mounted.root.addEventListener("zigzag-menu:select", (event) => {
      selected.push((event as CustomEvent).detail.value)
    })

    mounted.controller.open()
    await tick()

    // A real mouse highlights an item on hover before the click selects it;
    // Zag's `invokeOnSelect` reads the highlighted value. Simulate the hover.
    const edit = mounted.root.querySelector<HTMLElement>('[data-value="edit"]')!
    edit.dispatchEvent(
      new PointerEvent("pointermove", {
        bubbles: true,
        pointerType: "mouse",
        clientX: 5,
        clientY: 5,
      }),
    )
    await tick()
    edit.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(selected).toEqual(["edit"])
  })

  it("tears down cleanly on disconnect (no listeners left firing)", async () => {
    mounted = await mountMenu(FIXTURE)
    const controllerElement = mounted.root.querySelector('[data-controller~="zigzag-menu"]')!
    const trigger = mounted.root.querySelector('[data-part="trigger"]')!

    // Remove the controller — Stimulus calls disconnect().
    controllerElement.remove()
    await tick()

    // Clicking the (now detached) trigger must not flip state or throw.
    expect(() =>
      trigger.dispatchEvent(new Event("click", { bubbles: true })),
    ).not.toThrow()
    expect(mounted.controller.isOpen).toBe(false)
  })
})
