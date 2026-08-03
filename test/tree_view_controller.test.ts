import { afterEach, describe, expect, it } from "vitest"
import { TreeViewController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-tree-view" data-part="root">
    <div data-part="tree">
      <div data-part="branch" data-value="src">
        <div data-part="branch-control">
          <span data-part="branch-indicator">></span>
          <span data-part="branch-text">src</span>
        </div>
        <div data-part="branch-content">
          <div data-part="item" data-value="index"><span data-part="item-text">index.ts</span></div>
          <div data-part="item" data-value="app"><span data-part="item-text">app.ts</span></div>
        </div>
      </div>
      <div data-part="item" data-value="readme"><span data-part="item-text">README.md</span></div>
    </div>
  </div>
`

let mounted: MountResult<TreeViewController>
const setup = (html = FIXTURE) =>
  mount<TreeViewController>(html, "zag-tree-view", TreeViewController)

const part = (root: HTMLElement, sel: string) => root.querySelector<HTMLElement>(sel)!

afterEach(() => mounted?.teardown())

describe("TreeViewController", () => {
  it("wires tree roles from the nested markup", async () => {
    mounted = await setup()

    expect(mounted.element.getAttribute("data-scope")).toBe("tree-view")
    expect(part(mounted.root, '[data-part="tree"]').getAttribute("role")).toBe("tree")
    expect(part(mounted.root, '[data-value="readme"]').getAttribute("role")).toBe("treeitem")
    expect(part(mounted.root, '[data-value="src"]').getAttribute("role")).toBe("treeitem")
  })

  it("expands a branch when its control is clicked", async () => {
    mounted = await setup()

    part(mounted.root, '[data-value="src"] [data-part="branch-control"]').dispatchEvent(
      new MouseEvent("click", { bubbles: true }),
    )
    await tick()

    expect(mounted.controller.expanded).toContain("src")
  })

  it("selects an item when clicked and emits selection-change", async () => {
    mounted = await setup()
    const changes: string[][] = []
    mounted.root.addEventListener("zag-tree-view:selection-change", (e) => {
      changes.push((e as CustomEvent).detail.selectedValue)
    })

    part(mounted.root, '[data-value="readme"]').dispatchEvent(
      new MouseEvent("click", { bubbles: true }),
    )
    await tick()

    expect(mounted.controller.selected).toContain("readme")
    expect(changes.at(-1)).toContain("readme")
  })

  it("honors the default-expanded value", async () => {
    mounted = await setup(
      FIXTURE.replace(
        'data-controller="zag-tree-view"',
        'data-controller="zag-tree-view" data-zag-tree-view-expanded-value=\'["src"]\'',
      ),
    )
    expect(mounted.controller.expanded).toContain("src")
  })
})
