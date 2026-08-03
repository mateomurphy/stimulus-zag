import { afterEach, describe, expect, it } from "vitest"
import { ToastController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-toast">
    <template data-zag-toast-target="toastTemplate">
      <div data-part="root">
        <p data-part="title"></p>
        <p data-part="description"></p>
        <button data-part="close-trigger">x</button>
      </div>
    </template>
  </div>
`

let mounted: MountResult<ToastController>
const setup = (html = FIXTURE) => mount<ToastController>(html, "zag-toast", ToastController)
const roots = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[data-part="root"]'))

afterEach(() => mounted?.teardown())

describe("ToastController", () => {
  it("renders a toast from the template when created", async () => {
    mounted = await setup()

    mounted.controller.create({ title: "Saved", description: "All good", duration: 100000 })
    await tick()

    const list = roots(mounted.root)
    expect(list).toHaveLength(1)
    expect(list[0]!.querySelector('[data-part="title"]')?.textContent).toBe("Saved")
    expect(list[0]!.querySelector('[data-part="description"]')?.textContent).toBe("All good")
    expect(mounted.controller.count).toBe(1)
  })

  it("applies the toast type", async () => {
    mounted = await setup()

    mounted.controller.error({ title: "Nope", duration: 100000 })
    await tick()

    expect(roots(mounted.root)[0]!.getAttribute("data-type")).toBe("error")
  })

  it("stacks multiple toasts", async () => {
    mounted = await setup()

    mounted.controller.create({ title: "One", duration: 100000 })
    mounted.controller.create({ title: "Two", duration: 100000 })
    await tick()

    expect(roots(mounted.root)).toHaveLength(2)
    expect(mounted.controller.count).toBe(2)
  })

  it("creates a toast from a zag-toast:create event on the element", async () => {
    mounted = await setup()

    mounted.element.dispatchEvent(
      new CustomEvent("zag-toast:create", { detail: { title: "Via event", duration: 100000 } }),
    )
    await tick()

    expect(roots(mounted.root)[0]!.querySelector('[data-part="title"]')?.textContent).toBe(
      "Via event",
    )
  })

  it("dismisses a toast when its close-trigger is clicked", async () => {
    mounted = await setup()

    mounted.controller.create({ title: "Bye", duration: 100000 })
    await tick()
    expect(roots(mounted.root)).toHaveLength(1)

    const close = roots(mounted.root)[0]!.querySelector<HTMLElement>('[data-part="close-trigger"]')!
    close.click()
    // Wait past the toast's remove delay (200ms) for the exit + removal.
    await new Promise((resolve) => setTimeout(resolve, 400))

    expect(mounted.controller.count).toBe(0)
    expect(roots(mounted.root)).toHaveLength(0)
  })
})
