import { Application, type ControllerConstructor, type Controller } from "@hotwired/stimulus"
import { MenuController } from "../src/index"

/** Resolve after Stimulus has had a chance to run its lifecycle callbacks. */
export function tick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

export interface MountResult<T extends Controller = Controller> {
  application: Application
  root: HTMLElement
  element: HTMLElement
  controller: T
  teardown: () => void
}

/**
 * Render `html` into the document, start a Stimulus app with `controllerClass`
 * registered under `identifier`, and return the connected controller instance.
 *
 * `beforeStart` runs after the fixture is in the document but before Stimulus
 * connects, for tests that need to observe the very first render (controllers
 * spread props and machines run their entry actions during `connect`).
 */
export async function mount<T extends Controller>(
  html: string,
  identifier: string,
  controllerClass: ControllerConstructor,
  beforeStart?: (root: HTMLElement) => void,
): Promise<MountResult<T>> {
  const root = document.createElement("div")
  root.innerHTML = html.trim()
  document.body.appendChild(root)
  beforeStart?.(root)

  const application = Application.start(root)
  application.register(identifier, controllerClass)
  await tick()

  const element = root.querySelector<HTMLElement>(`[data-controller~="${identifier}"]`)
  if (!element) throw new Error(`No [data-controller=${identifier}] element found in fixture`)

  const controller = application.getControllerForElementAndIdentifier(element, identifier) as T
  if (!controller) throw new Error(`${identifier} controller did not connect`)

  return {
    application,
    root,
    element,
    controller,
    teardown() {
      application.stop()
      root.remove()
    },
  }
}

/** Convenience wrapper for the menu fixtures. */
export function mountMenu(html: string): Promise<MountResult<MenuController>> {
  return mount<MenuController>(html, "zag-menu", MenuController)
}
