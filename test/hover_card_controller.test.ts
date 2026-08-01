import { afterEach, describe, expect, it } from "vitest"
import { HoverCardController } from "../src/index"
import { mount, type MountResult } from "./helpers"

const FIXTURE = `
  <span data-controller="zigzag-hover-card"
        data-zigzag-hover-card-open-delay-value="0"
        data-zigzag-hover-card-close-delay-value="0">
    <a data-part="trigger" href="#">@ada</a>
    <div data-part="positioner">
      <div data-part="content">Ada Lovelace</div>
    </div>
  </span>
`

// Hover card applies open/close delays even to setOpen; wait past them.
const settle = () => new Promise((r) => setTimeout(r, 30))

let mounted: MountResult<HoverCardController>
const setup = (html = FIXTURE) => mount<HoverCardController>(html, "zigzag-hover-card", HoverCardController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("HoverCardController", () => {
  it("hides content while closed", async () => {
    mounted = await setup()

    expect(part(mounted.root, "content").hasAttribute("hidden")).toBe(true)
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("opens and closes programmatically", async () => {
    mounted = await setup()

    mounted.controller.open()
    await settle()
    expect(mounted.controller.isOpen).toBe(true)
    expect(part(mounted.root, "content").getAttribute("data-state")).toBe("open")

    mounted.controller.close()
    await settle()
    expect(mounted.controller.isOpen).toBe(false)
  })

  it("emits zigzag-hover-card:change on open and close", async () => {
    mounted = await setup()
    const events: boolean[] = []
    mounted.root.addEventListener("zigzag-hover-card:change", (e) => {
      events.push((e as CustomEvent).detail.open)
    })

    mounted.controller.open()
    await settle()
    mounted.controller.close()
    await settle()

    expect(events).toEqual([true, false])
  })
})
