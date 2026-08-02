import * as dialog from "@zag-js/dialog"
import { ZagController, type PartsMap } from "../zag_controller"

type DialogApi = dialog.Api

/**
 * Headless modal dialog — focus trap, scroll lock, and dismissal handled by Zag.
 *
 * Author the overlay parts with the `hidden` attribute so the dialog stays shut
 * before the controller connects; Zag clears it on open.
 *
 * ```html
 * <div data-controller="zag-dialog">
 *   <button data-part="trigger" class="...">Open</button>
 *   <div data-part="backdrop" hidden class="fixed inset-0 bg-black/50"></div>
 *   <div data-part="positioner" hidden class="fixed inset-0 grid place-items-center">
 *     <div data-part="content" hidden class="rounded-lg bg-white p-6">
 *       <h2 data-part="title">Title</h2>
 *       <p data-part="description">Description</p>
 *       <button data-part="close-trigger">Close</button>
 *     </div>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-dialog:change` with `detail` `{ open }` whenever it opens or closes.
 */
export class DialogController extends ZagController<DialogApi> {
  static identifier = "zag-dialog"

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
    // Zag leaves the positioner permanently rendered (it only kills pointer
    // events while closed), but authors typically make it `fixed inset-0`. Add
    // `hidden`/`data-state` so the closed state can be authored in the markup —
    // otherwise a full-screen positioner swallows every click on the page until
    // the controller connects.
    positioner: (api) => ({
      ...api.getPositionerProps(),
      hidden: !api.open,
      "data-state": api.open ? "open" : "closed",
    }),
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
