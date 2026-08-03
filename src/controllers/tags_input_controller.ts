import * as tagsInput from "@zag-js/tags-input"
import { ZagController, type PartsMap } from "../zag_controller"

type TagsInputApi = tagsInput.Api

/**
 * Headless tags input — type to add tags, backspace/click to remove.
 *
 * Tags are dynamic, so (like pagination) you provide a `<template>` for a tag
 * and stimulus-zag stamps one out per value.
 *
 * ```html
 * <div data-controller="zag-tags-input" data-part="root"
 *      data-zag-tags-input-name-value="labels"
 *      data-zag-tags-input-value-value='["bug","ui"]'>
 *   <label data-part="label">Labels</label>
 *   <div data-part="control">
 *     <template data-zag-tags-input-target="itemTemplate">
 *       <span data-part="item">
 *         <div data-part="item-preview">
 *           <span data-part="item-text"></span>
 *           <button data-part="item-delete-trigger">×</button>
 *         </div>
 *         <input data-part="item-input" />
 *       </span>
 *     </template>
 *     <input data-part="input" placeholder="Add tag…" />
 *   </div>
 *   <input data-part="hidden-input" />
 * </div>
 * ```
 *
 * Emits `zag-tags-input:change` with `detail` `{ value: string[] }`.
 */
export class TagsInputController extends ZagController<TagsInputApi> {
  static identifier = "zag-tags-input"

  static targets = ["itemTemplate"]

  static values = {
    value: { type: Array, default: [] as string[] },
    name: { type: String, default: "" },
    max: { type: Number, default: 0 },
    allowDuplicates: { type: Boolean, default: false },
    addOnPaste: { type: Boolean, default: false },
    editable: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
  }

  declare readonly valueValue: string[]
  declare readonly nameValue: string
  declare readonly maxValue: number
  declare readonly allowDuplicatesValue: boolean
  declare readonly addOnPasteValue: boolean
  declare readonly editableValue: boolean
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean

  declare readonly hasItemTemplateTarget: boolean
  declare readonly itemTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<TagsInputApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    input: (api) => api.getInputProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
    item: { each: (api, el) => api.getItemProps(tag(el)) },
    itemPreview: { each: (api, el) => api.getItemPreviewProps(tag(el)) },
    itemText: { each: (api, el) => api.getItemTextProps(tag(el)) },
    itemDeleteTrigger: { each: (api, el) => api.getItemDeleteTriggerProps(tag(el)) },
    itemInput: { each: (api, el) => api.getItemInputProps(tag(el)) },
  }

  protected machine: tagsInput.Machine = tagsInput.machine
  protected connectApi = tagsInput.connect

  private generated: HTMLElement[] = []
  private tagsSignature = ""

  protected get machineProps() {
    return {
      allowOverflow: false,
      allowDuplicates: this.allowDuplicatesValue,
      addOnPaste: this.addOnPasteValue,
      editable: this.editableValue,
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      ...(this.maxValue ? { max: this.maxValue } : {}),
      ...(this.valueValue.length ? { defaultValue: this.valueValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: tagsInput.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** Stamp out a tag element per value before the base spreads props. */
  protected prepare(api: TagsInputApi): void {
    const control = this.element.querySelector('[data-part="control"]')
    if (!control || !this.hasItemTemplateTarget) return

    const values = api.value
    const signature = JSON.stringify(values)
    if (signature === this.tagsSignature) return
    this.tagsSignature = signature

    for (const node of this.generated) node.remove()
    this.generated = []

    const input = control.querySelector('[data-part="input"]')
    values.forEach((value, index) => {
      const node = this.itemTemplateTarget.content.firstElementChild!.cloneNode(true) as HTMLElement
      node.dataset.index = String(index)
      node.dataset.value = value
      const text = node.querySelector('[data-part="item-text"]')
      if (text) text.textContent = value
      control.insertBefore(node, input)
      this.generated.push(node)
    })
  }

  disconnect(): void {
    for (const node of this.generated) node.remove()
    this.generated = []
    this.tagsSignature = ""
    super.disconnect()
  }

  /** The current tags. */
  get value(): string[] {
    return this.api?.value ?? []
  }

  setValue(value: string[]): void {
    this.api?.setValue(value)
  }

  add(value: string): void {
    this.api?.addValue(value)
  }

  clear(): void {
    this.api?.clearValue()
  }

  maxValueChanged(): void {
    this.reconfigure()
  }

  allowDuplicatesValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}

/** Resolve `{ index, value }` for a tag item element (or a child of one). */
function tag(element: HTMLElement): { index: string; value: string } {
  const item = element.matches('[data-part="item"]')
    ? element
    : (element.closest<HTMLElement>('[data-part="item"]') ?? element)
  return { index: item.dataset.index ?? "0", value: item.dataset.value ?? "" }
}
