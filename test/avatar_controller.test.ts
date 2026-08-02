import { afterEach, describe, expect, it } from "vitest"
import { AvatarController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-avatar" data-part="root">
    <img data-part="image" src="/nope.jpg" alt="Ada" />
    <span data-part="fallback">AL</span>
  </div>
`

let mounted: MountResult<AvatarController>

/**
 * Zag checks `img.complete` when it starts and resolves the status right away
 * for an already-decoded image. happy-dom never loads anything yet reports
 * `complete`, so pin it to `false` to model an image still in flight.
 */
const pending = (root: HTMLElement) => {
  const image = root.querySelector<HTMLImageElement>('[data-part="image"]')!
  Object.defineProperty(image, "complete", { value: false, configurable: true })
}

const setup = (html = FIXTURE) =>
  mount<AvatarController>(html, "zag-avatar", AvatarController, pending)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("AvatarController", () => {
  it("wires the root and parts", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("avatar")
    expect(part(mounted.root, "image")).toBeTruthy()
    expect(part(mounted.root, "fallback")).toBeTruthy()
  })

  it("emits zag-avatar:status with 'error' when the image fails", async () => {
    mounted = await setup()
    const statuses: string[] = []
    mounted.root.addEventListener("zag-avatar:status", (e) => {
      statuses.push((e as CustomEvent).detail.status)
    })

    part(mounted.root, "image").dispatchEvent(new Event("error"))
    await tick()

    expect(statuses).toContain("error")
  })
})
