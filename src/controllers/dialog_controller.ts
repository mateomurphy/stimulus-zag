import * as dialog from "@zag-js/dialog"
import { ZagController, type PartsMap } from "../zag_controller"

type DialogApi = dialog.Api

/**
 * Headless modal dialog — focus trap, scroll lock, and dismissal handled by Zag.
 *
 * ```html
 * <div data-controller="zigzag-dialog">
 *   <button data-part="trigger" class="...">Open</button>
 *   <div data-part="backdrop" class="fixed inset-0 bg-black/50 data-[state=closed]:hidden"></div>
 *   <div data-part="positioner" class="fixed inset-0 grid place-items-center">
 *     <div data-part="content" class="rounded-lg bg-white p-6 data-[state=closed]:hidden">
 *       <h2 data-part="title">Title</h2>
 *       <p data-part="description">Description</p>
 *       <button data-part="close-trigger">Close</button>
 *     </div>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zigzag-dialog:change` with `detail` `{ open }` whenever it opens or closes.
 */
export class DialogController extends ZagController<DialogApi> {
  static values = {
    open: { type: Boolean, default: false },
    role: { type: String, default: "dialog" },
    modal: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
    closeOnInteractOutside: { type: Boolean, default: true },
    preventScroll: { type: Boolean, default: true },
    trapFocus: { type: Boolean, default: true },
  }

  declare readonly openValue: boolean
  declare readonly roleValue: string
  declare readonly modalValue: boolean
  declare readonly closeOnEscapeValue: boolean
  declare readonly closeOnInteractOutsideValue: boolean
  declare readonly preventScrollValue: boolean
  declare readonly trapFocusValue: boolean

  static parts: PartsMap<DialogApi> = {
    trigger: (api) => api.getTriggerProps(),
    backdrop: (api) => api.getBackdropProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    title: (api) => api.getTitleProps(),
    description: (api) => api.getDescriptionProps(),
    closeTrigger: (api) => api.getCloseTriggerProps(),
  }

  protected machine: dialog.Machine = dialog.machine
  protected connectApi = dialog.connect

  protected get machineProps() {
    return {
      role: this.roleValue as dialog.Props["role"],
      modal: this.modalValue,
      closeOnEscape: this.closeOnEscapeValue,
      closeOnInteractOutside: this.closeOnInteractOutsideValue,
      preventScroll: this.preventScrollValue,
      trapFocus: this.trapFocusValue,
      defaultOpen: this.openValue,
      onOpenChange: (details: dialog.OpenChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  open(): void {
    this.api?.setOpen(true)
  }

  close(): void {
    this.api?.setOpen(false)
  }

  get isOpen(): boolean {
    return this.api?.open ?? false
  }

  roleValueChanged(): void {
    this.reconfigure()
  }

  modalValueChanged(): void {
    this.reconfigure()
  }

  closeOnEscapeValueChanged(): void {
    this.reconfigure()
  }

  closeOnInteractOutsideValueChanged(): void {
    this.reconfigure()
  }

  preventScrollValueChanged(): void {
    this.reconfigure()
  }

  trapFocusValueChanged(): void {
    this.reconfigure()
  }
}
