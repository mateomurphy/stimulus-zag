import { describe, expect, it } from "vitest"
import { Application } from "@hotwired/stimulus"
import { register, controllers, MenuController, DialogController } from "../src/index"
import { tick } from "./helpers"

describe("controller identifiers", () => {
  it("gives every controller a static identifier matching the controllers map", () => {
    for (const [identifier, controller] of Object.entries(controllers)) {
      expect((controller as { identifier?: string }).identifier).toBe(identifier)
    }
  })

  it("namespaces MenuController as zag-menu", () => {
    expect(MenuController.identifier).toBe("zag-menu")
  })
})

describe("register", () => {
  it("registers the given controllers by their identifiers and connects them", async () => {
    const root = document.createElement("div")
    root.innerHTML = `<div data-controller="zag-menu"><button data-part="trigger">Menu</button></div>`
    document.body.appendChild(root)

    const application = Application.start(root)
    register(application, MenuController, DialogController)
    await tick()

    const element = root.querySelector<HTMLElement>('[data-controller~="zag-menu"]')!
    const controller = application.getControllerForElementAndIdentifier(element, "zag-menu")
    expect(controller).toBeInstanceOf(MenuController)

    application.stop()
    root.remove()
  })
})
