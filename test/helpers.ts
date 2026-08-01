import { Application } from "@hotwired/stimulus"
import { MenuController } from "../src/index"

/** Resolve after Stimulus has had a chance to run its lifecycle callbacks. */
export function tick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

export interface MountResult {
  application: Application
  root: HTMLElement
  controller: MenuController
  teardown: () => void
}

/**
 * Render `html` into the document, start a Stimulus app with the menu
 * controller registered, and return the connected controller instance.
 */
export async function mountMenu(html: string): Promise<MountResult> {
  const root = document.createElement("div")
  root.innerHTML = html.trim()
  document.body.appendChild(root)

  const application = Application.start(root)
  application.register("zigzag-menu", MenuController)
  await tick()

  const element = root.querySelector<HTMLElement>('[data-controller~="zigzag-menu"]')
  if (!element) throw new Error("No [data-controller=zigzag-menu] element found in fixture")

  const controller = application.getControllerForElementAndIdentifier(
    element,
    "zigzag-menu",
  ) as MenuController
  if (!controller) throw new Error("Menu controller did not connect")

  return {
    application,
    root,
    controller,
    teardown() {
      application.stop()
      root.remove()
    },
  }
}
