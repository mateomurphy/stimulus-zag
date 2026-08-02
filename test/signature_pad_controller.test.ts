import { afterEach, describe, expect, it } from "vitest"
import { SignaturePadController } from "../src/index"
import { mount, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zigzag-signature-pad" data-part="root">
    <label data-part="label">Signature</label>
    <div data-part="control"><svg data-part="segment"></svg><div data-part="guide"></div></div>
    <button data-part="clear-trigger">Clear</button>
    <input data-part="hidden-input" />
    <template data-zigzag-signature-pad-target="pathTemplate"><path data-part="segment-path" /></template>
  </div>
`
let mounted: MountResult<SignaturePadController>
const setup = (html = FIXTURE) => mount<SignaturePadController>(html, "zigzag-signature-pad", SignaturePadController)
afterEach(() => mounted?.teardown())
describe("SignaturePadController", () => {
  it("starts empty and wires the control", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("signature-pad")
    expect(mounted.controller.isEmpty).toBe(true)
    expect(mounted.root.querySelector('[data-part="control"]')).toBeTruthy()
  })
  it("renders a path per default stroke", async () => {
    mounted = await setup(
      FIXTURE.replace('data-part="root"', 'data-part="root" data-zigzag-signature-pad-paths-value=\'["M0 0 L10 10","M5 5 L20 20"]\''),
    )
    expect(mounted.root.querySelectorAll('[data-part="segment-path"]')).toHaveLength(2)
    expect(mounted.controller.isEmpty).toBe(false)
    expect(mounted.controller.paths).toHaveLength(2)
  })
})
