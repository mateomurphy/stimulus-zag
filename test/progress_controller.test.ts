import { afterEach, describe, expect, it } from "vitest"
import { ProgressController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zigzag-progress" data-part="root" data-zigzag-progress-value-value="40">
    <span data-part="label">Uploading</span>
    <span data-part="value-text"></span>
    <div data-part="track"><div data-part="range"></div></div>
  </div>
`

let mounted: MountResult<ProgressController>
const setup = (html = FIXTURE) => mount<ProgressController>(html, "zigzag-progress", ProgressController)

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`)!

afterEach(() => mounted?.teardown())

describe("ProgressController", () => {
  it("reflects the initial value and progressbar role", async () => {
    mounted = await setup()

    expect(part(mounted.root, "track").getAttribute("role")).toBe("progressbar")
    expect(part(mounted.root, "track").getAttribute("aria-valuenow")).toBe("40")
    expect(mounted.controller.value).toBe(40)
    expect(mounted.controller.percent).toBe(40)
  })

  it("updates when set() is called", async () => {
    mounted = await setup()

    mounted.controller.set(75)
    await tick()

    expect(mounted.controller.value).toBe(75)
    expect(part(mounted.root, "track").getAttribute("aria-valuenow")).toBe("75")
  })

  it("supports an indeterminate state", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zigzag-progress"',
        'data-controller="zigzag-progress" data-zigzag-progress-indeterminate-value="true"',
      ),
    )
    expect(mounted.controller.value).toBeNull()
    expect(part(mounted.root, "root").getAttribute("data-state")).toBe("indeterminate")
  })
})
