import * as fileUpload from "@zag-js/file-upload"
import { ZagController, type PartsMap } from "../zag_controller"

type FileUploadApi = fileUpload.Api

/**
 * Headless file upload with drag-and-drop.
 *
 * The accepted-file list is dynamic, so you provide an `<template>` for one file
 * item; stimulus-zag stamps one out per accepted file and wires its parts.
 *
 * ```html
 * <div data-controller="zag-file-upload" data-part="root"
 *      data-zag-file-upload-max-files-value="5">
 *   <div data-part="dropzone">Drop files here</div>
 *   <button data-part="trigger">Choose files</button>
 *   <input data-part="hidden-input" />
 *   <ul data-part="item-group"></ul>
 *   <template data-zag-file-upload-target="itemTemplate">
 *     <li data-part="item">
 *       <span data-part="item-name"></span>
 *       <span data-part="item-size-text"></span>
 *       <button data-part="item-delete-trigger">×</button>
 *     </li>
 *   </template>
 * </div>
 * ```
 *
 * Emits `zag-file-upload:change` with `detail` `{ acceptedFiles, rejectedFiles }`.
 */
export class FileUploadController extends ZagController<FileUploadApi> {
  static identifier = "zag-file-upload"

  static targets = ["itemTemplate"]

  static values = {
    accept: { type: String, default: "" },
    maxFiles: { type: Number, default: 1 },
    maxFileSize: { type: Number, default: 0 },
    directory: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    name: { type: String, default: "" },
  }

  declare readonly acceptValue: string
  declare readonly maxFilesValue: number
  declare readonly maxFileSizeValue: number
  declare readonly directoryValue: boolean
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly nameValue: string

  declare readonly hasItemTemplateTarget: boolean
  declare readonly itemTemplateTarget: HTMLTemplateElement

  static parts: PartsMap<FileUploadApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    dropzone: (api) => api.getDropzoneProps(),
    trigger: (api) => api.getTriggerProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
    itemGroup: (api) => api.getItemGroupProps(),
  }

  protected machine: fileUpload.Machine = fileUpload.machine
  protected connectApi = fileUpload.connect

  private filesSignature = ""
  private fileNodes: Array<{ item: HTMLElement; file: File }> = []

  protected get machineProps() {
    return {
      maxFiles: this.maxFilesValue,
      directory: this.directoryValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      ...(this.acceptValue ? { accept: this.acceptValue } : {}),
      ...(this.maxFileSizeValue ? { maxFileSize: this.maxFileSizeValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onFileChange: (details: fileUpload.FileChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
      onFileReject: (details: fileUpload.FileRejectDetails) => {
        this.dispatch("reject", { detail: details })
      },
    }
  }

  /** Render one item per accepted file, then wire its parts. */
  protected prepare(api: FileUploadApi): void {
    const group = this.element.querySelector<HTMLElement>('[data-part="item-group"]')
    if (!group || !this.hasItemTemplateTarget) return

    const files = api.acceptedFiles
    const signature = files.map((f) => `${f.name}:${f.size}`).join("|")
    if (signature !== this.filesSignature) {
      this.filesSignature = signature
      for (const node of this.fileNodes) node.item.remove()
      this.fileNodes = []
      for (const file of files) {
        const item = this.itemTemplateTarget.content.firstElementChild!.cloneNode(
          true,
        ) as HTMLElement
        group.appendChild(item)
        this.fileNodes.push({ item, file })
      }
    }

    for (const { item, file } of this.fileNodes) {
      this.spread(item, api.getItemProps({ file }))
      this.spreadChild(item, "item-name", () => {
        const el = this.child(item, "item-name")
        if (el) el.textContent = file.name
        return api.getItemNameProps({ file })
      })
      this.spreadChild(item, "item-size-text", () => api.getItemSizeTextProps({ file }))
      this.spreadChild(item, "item-preview", () => api.getItemPreviewProps({ file }))
      this.spreadChild(item, "item-delete-trigger", () => api.getItemDeleteTriggerProps({ file }))
    }
  }

  disconnect(): void {
    for (const node of this.fileNodes) node.item.remove()
    this.fileNodes = []
    this.filesSignature = ""
    super.disconnect()
  }

  // ── Programmatic control ────────────────────────────────────────────────

  /** The accepted files. */
  get files(): File[] {
    return this.api?.acceptedFiles ?? []
  }

  setFiles(files: File[]): void {
    this.api?.setFiles(files)
  }

  clear(): void {
    this.api?.clearFiles()
  }

  /** Open the native file picker. */
  open(): void {
    this.api?.openFilePicker()
  }

  acceptValueChanged(): void {
    this.reconfigure()
  }

  maxFilesValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  private child(item: HTMLElement, part: string): HTMLElement | null {
    return item.querySelector<HTMLElement>(`[data-part="${part}"]`)
  }

  private spreadChild(item: HTMLElement, part: string, props: () => Record<string, unknown>): void {
    const el = this.child(item, part)
    if (el) this.spread(el, props())
  }
}
