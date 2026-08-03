import { afterEach, describe, expect, it } from "vitest"
import { FileUploadController } from "../src/index"
import { mount, tick, type MountResult } from "./helpers"

const FIXTURE = `
  <div data-controller="zag-file-upload" data-part="root" data-zag-file-upload-max-files-value="5">
    <div data-part="dropzone">Drop</div>
    <button data-part="trigger">Choose</button>
    <input data-part="hidden-input" />
    <ul data-part="item-group"></ul>
    <template data-zag-file-upload-target="itemTemplate">
      <li data-part="item">
        <span data-part="item-name"></span>
        <span data-part="item-size-text"></span>
        <button data-part="item-delete-trigger">x</button>
      </li>
    </template>
  </div>
`

let mounted: MountResult<FileUploadController>
const setup = (html = FIXTURE) =>
  mount<FileUploadController>(html, "zag-file-upload", FileUploadController)
const items = (r: HTMLElement) => Array.from(r.querySelectorAll<HTMLElement>('[data-part="item"]'))
const file = (name: string) => new File(["x".repeat(10)], name, { type: "text/plain" })

afterEach(() => mounted?.teardown())

describe("FileUploadController", () => {
  it("wires the dropzone and hidden input", async () => {
    mounted = await setup()
    expect(mounted.element.getAttribute("data-scope")).toBe("file-upload")
    expect(
      (mounted.root.querySelector('[data-part="hidden-input"]') as HTMLInputElement).type,
    ).toBe("file")
    expect(items(mounted.root)).toHaveLength(0)
  })

  it("renders an item per accepted file", async () => {
    mounted = await setup()
    mounted.controller.setFiles([file("a.txt"), file("b.txt")])
    await tick()

    expect(items(mounted.root)).toHaveLength(2)
    expect(items(mounted.root)[0]!.querySelector('[data-part="item-name"]')?.textContent).toBe(
      "a.txt",
    )
    expect(mounted.controller.files.map((f) => f.name)).toEqual(["a.txt", "b.txt"])
  })

  it("emits change and clears", async () => {
    mounted = await setup()
    const changes: number[] = []
    mounted.root.addEventListener("zag-file-upload:change", (e) => {
      changes.push((e as CustomEvent).detail.acceptedFiles.length)
    })
    mounted.controller.setFiles([file("a.txt")])
    await tick()
    expect(changes.at(-1)).toBe(1)

    mounted.controller.clear()
    await tick()
    expect(items(mounted.root)).toHaveLength(0)
    expect(mounted.controller.files).toHaveLength(0)
  })
})
