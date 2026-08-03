import { afterEach, describe, expect, it } from "vitest"
import { AccordionController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-accordion" data-part="root" id="faq">
    <div data-part="item" data-value="one">
      <h3><button data-part="item-trigger">One <span data-part="item-indicator">v</span></button></h3>
      <div data-part="item-content">First answer</div>
    </div>
    <div data-part="item" data-value="two">
      <h3><button data-part="item-trigger">Two</button></h3>
      <div data-part="item-content">Second answer</div>
    </div>
  </div>
`

let mounted: MountResult<AccordionController>
const setup = (html = FIXTURE) =>
  mount<AccordionController>(html, "zag-accordion", AccordionController)

/**
 * Activate a trigger the way a real click does: focus first (so the machine
 * leaves its `idle` state), then click. happy-dom doesn't focus on click for us.
 */
function activate(el: HTMLElement): void {
  el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))
  el.dispatchEvent(new MouseEvent("click", { bubbles: true }))
}

afterEach(() => mounted?.teardown())

describe("AccordionController", () => {
  it("wires roles and collapsed state on connect", async () => {
    mounted = await setup()
    const triggers = mounted.root.querySelectorAll('[data-part="item-trigger"]')

    expect(mounted.element.getAttribute("data-scope")).toBe("accordion")
    triggers.forEach((t) => expect(t.getAttribute("aria-expanded")).toBe("false"))
    expect(triggers[0]!.getAttribute("aria-controls")).toBeTruthy()
  })

  it("expands a section when its trigger is clicked", async () => {
    mounted = await setup()
    const trigger = mounted.root.querySelector<HTMLElement>('[data-part="item-trigger"]')!

    activate(trigger)
    await tick()

    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(trigger.getAttribute("data-state")).toBe("open")
  })

  it("emits zag-accordion:change with the expanded values", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zag-accordion:change", (e) => {
      changes.push((e as CustomEvent).detail.value)
    })

    const trigger = mounted.root.querySelector<HTMLElement>(
      '[data-value="two"] [data-part="item-trigger"]',
    )!
    activate(trigger)
    await tick()

    expect(changes.at(-1)).toEqual(["two"])
  })

  it("honors the default-open value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zag-accordion"',
        'data-controller="zag-accordion" data-zag-accordion-value-value=\'["two"]\'',
      ),
    )
    const secondTrigger = mounted.root.querySelector(
      '[data-value="two"] [data-part="item-trigger"]',
    )!
    expect(secondTrigger.getAttribute("aria-expanded")).toBe("true")
  })
})
