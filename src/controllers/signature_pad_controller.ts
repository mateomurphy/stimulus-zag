import * as signaturePad from "@zag-js/signature-pad"
import { ZagController, type PartsMap } from "../zag_controller"

type SignaturePadApi = signaturePad.Api

/**
 * Headless signature pad (draw with a pointer, capture as SVG paths).
 *
 * Committed strokes are dynamic, so you provide an `<template>` for a path and
 * Zigzag renders one per stroke inside the `segment` SVG.
 *
 * ```html
 * <div data-controller="zigzag-signature-pad" data-part="root">
 *   <label data-part="label">Signature</label>
 *   <div data-part="control">
 *     <svg data-part="segment"></svg>
 *     <div data-part="guide"></div>
 *   </div>
 *   <button data-part="clear-trigger">Clear</button>
 *   <input data-part="hidden-input" />
 *   <template data-zigzag-signature-pad-target="pathTemplate"><path data-part="segment-path" /></template>
 * </div>
 * ```
 *
 * Emits `zigzag-signature-pad:draw-end` with `detail` `{ paths }`.
 */
export class SignaturePadController extends ZagController<SignaturePadApi> {
  static targets = ["pathTemplate"]

  static values = {
    paths: { type: Array, default: [] as string[] },
    name: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
  }

  declare readonly pathsValue: string[]
  declare readonly nameValue: string
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean

  declare readonly hasPathTemplateTarget: boolean
  declare readonly pathTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<SignaturePadApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    segment: (api) => api.getSegmentProps(),
    guide: (api) => api.getGuideProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
  }

  protected machine: signaturePad.Machine = signaturePad.machine
  protected connectApi = signaturePad.connect

  private pathsSignature = ""
  private pathNodes: HTMLElement[] = []
  private dataUrl = ""

  protected get machineProps() {
    return {
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      ...(this.pathsValue.length ? { defaultPaths: this.pathsValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onDrawEnd: (details: signaturePad.DrawEndDetails) => {
        // Capture the signature as a data URL for the hidden input / form.
        this.api?.getDataUrl("image/png").then((url) => {
          this.dataUrl = url
          this.render()
        })
        this.dispatch("draw-end", { detail: details })
      },
    }
  }

  /** Render one path element per committed stroke. */
  protected prepare(api: SignaturePadApi): void {
    const segment = this.element.querySelector<HTMLElement>('[data-part="segment"]')
    if (!segment || !this.hasPathTemplateTarget) return

    const paths = api.paths
    const signature = JSON.stringify(paths)
    if (signature !== this.pathsSignature) {
      this.pathsSignature = signature
      for (const node of this.pathNodes) node.remove()
      this.pathNodes = []
      for (const _path of paths) {
        const node = this.pathTemplateTarget.content.firstElementChild!.cloneNode(true) as HTMLElement
        segment.appendChild(node)
        this.pathNodes.push(node)
      }
    }

    this.pathNodes.forEach((node, index) => {
      this.spread(node, api.getSegmentPathProps({ path: paths[index]! }))
    })

    const hiddenInput = this.element.querySelector<HTMLElement>('[data-part="hidden-input"]')
    if (hiddenInput) this.spread(hiddenInput, api.getHiddenInputProps({ value: this.dataUrl }))
  }

  disconnect(): void {
    for (const node of this.pathNodes) node.remove()
    this.pathNodes = []
    this.pathsSignature = ""
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  get isEmpty(): boolean {
    return this.api?.empty ?? true
  }

  get paths(): string[] {
    return this.api?.paths ?? []
  }

  clear(): void {
    this.api?.clear()
  }

  /** Export the signature as a data URL (e.g. `"image/png"`). */
  toDataUrl(type: "image/png" | "image/jpeg" | "image/svg+xml" = "image/png"): Promise<string> {
    return this.api?.getDataUrl(type) ?? Promise.resolve("")
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}
