import { afterEach, describe, expect, it } from "vitest"
import { QrCodeController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zag-qr-code" data-part="root" data-zag-qr-code-value-value="https://example.com">
    <svg data-part="frame"><path data-part="pattern" /></svg>
  </div>
`
let mounted: MountResult<QrCodeController>
const setup = (html = FIXTURE) => mount<QrCodeController>(html, "zag-qr-code", QrCodeController)
afterEach(() => mounted?.teardown())
describe("QrCodeController", () => {
  it("renders a QR frame for the value", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("qr-code")
    expect(mounted.controller.value).toBe("https://example.com")
    const path = mounted.root.querySelector('[data-part="pattern"]')
    expect(path?.getAttribute("d")).toBeTruthy()
  })
  it("updates the pattern when the value changes", async () => {
    mounted = await setup()
    const before = mounted.root.querySelector('[data-part="pattern"]')?.getAttribute("d")
    mounted.controller.setValue("https://stimulus-zag.dev/a-much-longer-url")
    await tick()
    const after = mounted.root.querySelector('[data-part="pattern"]')?.getAttribute("d")
    expect(after).not.toBe(before)
    expect(mounted.controller.value).toBe("https://stimulus-zag.dev/a-much-longer-url")
  })
})
