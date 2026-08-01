import { Application } from "@hotwired/stimulus"
import { afterEach, describe, expect, it } from "vitest"
import { MenuController } from "../src/index"
import { tick } from "./helpers"

// Two menus nested inside one another. Both expose `data-part="trigger"`, so
// this exercises ZagController#owns: a parent controller must wire only its own
// parts, never a nested controller's.
const NESTED = `
  <div data-controller="zigzag-menu" id="outer">
    <button data-part="trigger" id="outer-trigger">Outer</button>
    <div data-part="positioner">
      <div data-part="content">
        <div data-controller="zigzag-menu" id="inner">
          <button data-part="trigger" id="inner-trigger">Inner</button>
          <div data-part="positioner"><div data-part="content"></div></div>
        </div>
      </div>
    </div>
  </div>
`

let application: Application
let root: HTMLElement

afterEach(() => {
  application?.stop()
  root?.remove()
})

describe("ZagController scoping", () => {
  it("wires only its own parts, not a nested controller's", async () => {
    root = document.createElement("div")
    root.innerHTML = NESTED.trim()
    document.body.appendChild(root)

    application = Application.start(root)
    application.register("zigzag-menu", MenuController)
    await tick()

    const outerElement = root.querySelector<HTMLElement>("#outer")!
    const outer = application.getControllerForElementAndIdentifier(
      outerElement,
      "zigzag-menu",
    ) as MenuController & { findParts(name: string): HTMLElement[] }

    // The outer controller must resolve exactly one trigger and one content —
    // its own — never the nested menu's, even though they share `data-part`.
    const triggers = outer.findParts("trigger")
    const contents = outer.findParts("content")

    expect(triggers).toHaveLength(1)
    expect(triggers[0]!.closest("[data-controller]")).toBe(outerElement)
    expect(contents).toHaveLength(1)
    expect(contents[0]!.closest("[data-controller]")).toBe(outerElement)
  })
})
