import { afterEach, describe, expect, it } from "vitest"
import { AvatarController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-avatar" data-part="root">
    <img data-part="image" src="/nope.jpg" alt="Ada" />
    <span data-part="fallback">AL</span>
  </div>
`

let mounted: MountResult<AvatarController>
const setup = (html = FIXTURE) => mount<AvatarController>(html, "zigzag-avatar", AvatarController)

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

  it("emits zigzag-avatar:status with 'error' when the image fails", async () => {
    mounted = await setup()
    const statuses: string[] = []
    mounted.root.addEventListener("zigzag-avatar:status", (e) => {
      statuses.push((e as CustomEvent).detail.status)
    })

    part(mounted.root, "image").dispatchEvent(new Event("error"))
    await tick()

    expect(statuses).toContain("error")
  })
})
