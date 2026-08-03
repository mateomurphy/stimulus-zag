import { afterEach, describe, expect, it } from "vitest"
import { SignaturePadController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"
const FIXTURE = `
  <div data-controller="zag-signature-pad" data-part="root">
    <label data-part="label">Signature</label>
    <div data-part="control"><svg data-part="segment"></svg><div data-part="guide"></div></div>
    <button data-part="clear-trigger">Clear</button>
    <input data-part="hidden-input" />
    <template data-zag-signature-pad-target="pathTemplate"><path data-part="segment-path" /></template>
  </div>
`
const SVG_NAMESPACE = "http://www.w3.org/2000/svg"

let mounted: MountResult<SignaturePadController>
/** happy-dom has no pointer capture; Zag reaches for it on the first pointerdown. */
const stubPointerCapture = (root: HTMLElement) => {
  const control = root.querySelector<HTMLElement>('[data-part="control"]')!
  control.setPointerCapture = () => {}
  control.hasPointerCapture = () => false
  control.releasePointerCapture = () => {}
}
const setup = (html = FIXTURE) =>
  mount<SignaturePadController>(
    html,
    "zag-signature-pad",
    SignaturePadController,
    stubPointerCapture,
  )

const pointer = (type: string, x: number, y: number) =>
  new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    clientX: x,
    clientY: y,
    button: 0,
    buttons: 1,
  })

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
      FIXTURE.replace(
        'data-part="root"',
        'data-part="root" data-zag-signature-pad-paths-value=\'["M0 0 L10 10","M5 5 L20 20"]\'',
      ),
    )
    expect(mounted.root.querySelectorAll('[data-part="segment-path"]')).toHaveLength(2)
    expect(mounted.controller.isEmpty).toBe(false)
    expect(mounted.controller.paths).toHaveLength(2)
  })
  it("renders paths in the SVG namespace so they actually draw", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-part="root"',
        'data-part="root" data-zag-signature-pad-paths-value=\'["M0 0 L10 10"]\'',
      ),
    )
    // A `<path>` inside a `<template>` parses as HTML; an SVG only paints real
    // SVG nodes, so the controller has to rebuild it in the SVG namespace.
    expect(mounted.root.querySelector('[data-part="segment-path"]')!.namespaceURI).toBe(
      SVG_NAMESPACE,
    )
  })
  it("renders the in-flight stroke while drawing", async () => {
    mounted = await setup()
    const control = mounted.root.querySelector<HTMLElement>('[data-part="control"]')!

    control.dispatchEvent(pointer("pointerdown", 10, 10))
    await tick()
    for (const [x, y] of [
      [20, 20],
      [30, 35],
      [45, 50],
    ]) {
      document.dispatchEvent(pointer("pointermove", x!, y!))
      await tick()
    }

    // Still mid-stroke: nothing committed yet, but the ink must already be drawn.
    expect(mounted.controller.paths).toHaveLength(0)
    expect(mounted.root.querySelectorAll('[data-part="segment-path"]').length).toBeGreaterThan(0)
  })
})
