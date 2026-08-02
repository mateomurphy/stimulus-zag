import { afterEach, describe, expect, it } from "vitest"
import { TourController } from "../src/index"
import { mount, type MountResult } from "./helpers"
const settle = () => new Promise((r) => setTimeout(r, 40))
const STEPS = JSON.stringify([
  { id: "s1", target: "#save", title: "Save", description: "Save your work." },
  { id: "s2", target: "#share", title: "Share", description: "Share it." },
])
const FIXTURE = `
  <div>
    <button id="save">Save</button>
    <button id="share">Share</button>
    <div data-controller="zigzag-tour" data-zigzag-tour-steps-value='${STEPS}'>
      <div data-part="backdrop"></div>
      <div data-part="positioner">
        <div data-part="content">
          <p data-part="title"></p>
          <p data-part="description"></p>
          <button data-part="action-trigger" data-action="next">Next</button>
        </div>
      </div>
    </div>
  </div>
`
let mounted: MountResult<TourController>
const setup = () => mount<TourController>(FIXTURE, "zigzag-tour", TourController)
afterEach(() => mounted?.teardown())
describe("TourController", () => {
  it("is closed until started", async () => {
    mounted = await setup()
    expect(mounted.controller.open).toBe(false)
    expect(mounted.controller.stepId).toBeNull()
  })
  it("starts and advances steps", async () => {
    mounted = await setup()
    mounted.controller.start()
    await settle()
    expect(mounted.controller.stepId).toBe("s1")
    expect(mounted.root.querySelector('[data-part="title"]')?.textContent).toBe("Save")
    mounted.controller.next()
    await settle()
    expect(mounted.controller.stepId).toBe("s2")
    expect(mounted.root.querySelector('[data-part="title"]')?.textContent).toBe("Share")
  })
})
