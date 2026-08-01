import { afterEach, describe, expect, it } from "vitest"
import { PaginationController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <nav data-controller="zigzag-pagination" data-part="root"
       data-zigzag-pagination-count-value="100"
       data-zigzag-pagination-page-size-value="10"
       data-zigzag-pagination-sibling-count-value="1">
    <button data-part="prev-trigger">Prev</button>
    <ul data-zigzag-pagination-target="list">
      <template data-zigzag-pagination-target="pageTemplate">
        <li><button data-part="item"></button></li>
      </template>
      <template data-zigzag-pagination-target="ellipsisTemplate">
        <li><span data-part="ellipsis">…</span></li>
      </template>
    </ul>
    <button data-part="next-trigger">Next</button>
  </nav>
`

let mounted: MountResult<PaginationController>
const setup = (html = FIXTURE) => mount<PaginationController>(html, "zigzag-pagination", PaginationController)

const pageButtons = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[data-part="item"]'))

afterEach(() => mounted?.teardown())

describe("PaginationController", () => {
  it("renders page buttons from api.pages", async () => {
    mounted = await setup()

    expect(mounted.controller.totalPages).toBe(10)
    const labels = pageButtons(mounted.root).map((b) => b.textContent)
    // page 1 with sibling 1: 1 2 … 10
    expect(labels).toContain("1")
    expect(labels).toContain("2")
    expect(labels).toContain("10")
    // an ellipsis is rendered for the gap
    expect(mounted.root.querySelector('[data-part="ellipsis"]')).toBeTruthy()
  })

  it("navigates when a page button is clicked", async () => {
    mounted = await setup()

    const two = pageButtons(mounted.root).find((b) => b.textContent === "2")!
    two.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.page).toBe(2)
  })

  it("advances with the next trigger and emits change", async () => {
    mounted = await setup()
    const changes: number[] = []
    mounted.root.addEventListener("zigzag-pagination:change", (e) => {
      changes.push((e as CustomEvent).detail.page)
    })

    mounted.root
      .querySelector<HTMLElement>('[data-part="next-trigger"]')!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }))
    await tick()

    expect(mounted.controller.page).toBe(2)
    expect(changes.at(-1)).toBe(2)
  })

  it("re-renders the page window as the page changes", async () => {
    mounted = await setup()

    mounted.controller.setPage(5)
    await tick()

    const labels = pageButtons(mounted.root).map((b) => b.textContent)
    // page 5 with sibling 1: 1 … 4 5 6 … 10
    expect(labels).toEqual(expect.arrayContaining(["1", "4", "5", "6", "10"]))
    const selected = mounted.root.querySelector('[data-part="item"][data-selected]')
    expect(selected?.textContent).toBe("5")
  })
})
