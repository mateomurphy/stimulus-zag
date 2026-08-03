import * as select from "@zag-js/select"
import { ZagController, type PartsMap } from "../zag_controller"

type SelectApi = select.Api
interface Option {
  value: string
  label: string
  disabled: boolean
}

/**
 * Headless select — a custom, accessible dropdown backed by a real hidden
 * `<select>` for form submission.
 *
 * Options are authored as `item` parts carrying `data-value`; stimulus-zag builds the
 * Zag collection from them (and stamps matching `<option>`s into the hidden
 * select if you render one).
 *
 * ```html
 * <div data-controller="zag-select" data-part="root"
 *      data-zag-select-name-value="fruit">
 *   <label data-part="label">Fruit</label>
 *   <button data-part="trigger">
 *     <span data-part="value-text">Pick one</span>
 *     <span data-part="indicator">▾</span>
 *   </button>
 *   <div data-part="positioner">
 *     <ul data-part="content" hidden class="z-50">
 *       <li data-part="item" data-value="apple">
 *         <span data-part="item-text">Apple</span>
 *         <span data-part="item-indicator">✓</span>
 *       </li>
 *       <li data-part="item" data-value="banana"><span data-part="item-text">Banana</span></li>
 *     </ul>
 *   </div>
 *   <select data-part="hidden-select"></select>
 * </div>
 * ```
 *
 * Emits `zag-select:change` with `detail` `{ value, items }`.
 */
export class SelectController extends ZagController<SelectApi> {
  static identifier = "zag-select"

  static values = {
    value: { type: Array, default: [] as string[] },
    multiple: { type: Boolean, default: false },
    name: { type: String, default: "" },
    placement: { type: String, default: "bottom-start" },
    closeOnSelect: { type: Boolean, default: true },
    loopFocus: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
  }

  declare readonly valueValue: string[]
  declare readonly multipleValue: boolean
  declare readonly nameValue: string
  declare readonly placementValue: string
  declare readonly closeOnSelectValue: boolean
  declare readonly loopFocusValue: boolean
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly invalidValue: boolean
  declare readonly readOnlyValue: boolean

  static parts: PartsMap<SelectApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    trigger: (api) => api.getTriggerProps(),
    valueText: (api) => api.getValueTextProps(),
    indicator: (api) => api.getIndicatorProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    list: (api) => api.getListProps(),
    hiddenSelect: (api) => api.getHiddenSelectProps(),
    item: { each: (api, el) => api.getItemProps({ item: option(el) }) },
    itemText: { each: (api, el) => api.getItemTextProps({ item: option(el) }) },
    itemIndicator: { each: (api, el) => api.getItemIndicatorProps({ item: option(el) }) },
  }

  protected machine: select.Machine = select.machine
  protected connectApi = select.connect

  private collectionCache?: {
    signature: string
    collection: ReturnType<typeof select.collection<Option>>
  }
  private optionsSignature = ""

  protected get machineProps() {
    return {
      collection: this.collection,
      multiple: this.multipleValue,
      closeOnSelect: this.closeOnSelectValue,
      loopFocus: this.loopFocusValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      positioning: {
        placement: this.placementValue as NonNullable<select.Props["positioning"]>["placement"],
      },
      ...(this.valueValue.length ? { defaultValue: this.valueValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: select.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
      onOpenChange: (details: { open: boolean }) => {
        this.dispatch("open-change", { detail: details })
      },
    }
  }

  /** Keep the hidden `<select>` (if any) populated and in sync with the value. */
  protected prepare(api: SelectApi): void {
    const hidden = this.element.querySelector<HTMLSelectElement>('[data-part="hidden-select"]')
    if (!hidden) return

    const options = this.options
    const signature = JSON.stringify(options)
    if (signature !== this.optionsSignature) {
      this.optionsSignature = signature
      hidden.querySelectorAll("option[data-zag-generated]").forEach((o) => o.remove())
      const fragment = document.createDocumentFragment()
      for (const opt of options) {
        const node = document.createElement("option")
        node.value = opt.value
        node.textContent = opt.label
        node.setAttribute("data-zag-generated", "")
        fragment.appendChild(node)
      }
      hidden.appendChild(fragment)
    }

    const values = api.value
    hidden.querySelectorAll("option").forEach((o) => {
      o.selected = values.includes(o.value)
    })
  }

  // ── Programmatic control ────────────────────────────────────────────────

  /** The selected value(s). */
  get value(): string[] {
    return this.api?.value ?? []
  }

  /** The selected labels joined for display. */
  get valueAsString(): string {
    return this.api?.valueAsString ?? ""
  }

  setValue(value: string[]): void {
    this.api?.setValue(value)
  }

  clear(): void {
    this.api?.clearValue()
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

  // ── Collection ────────────────────────────────────────────────────────────

  private get options(): Option[] {
    return Array.from(this.element.querySelectorAll<HTMLElement>('[data-part="item"]')).map(option)
  }

  private get collection() {
    const options = this.options
    const signature = JSON.stringify(options)
    let cache = this.collectionCache
    if (!cache || cache.signature !== signature) {
      cache = { signature, collection: select.collection({ items: options }) }
      this.collectionCache = cache
    }
    return cache.collection
  }

  multipleValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  invalidValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }

  placementValueChanged(): void {
    this.reconfigure()
  }
}

/** Build a collection item from an `item` part (or a child of one). */
function option(element: HTMLElement): Option {
  const item = element.matches('[data-part="item"]')
    ? element
    : (element.closest<HTMLElement>('[data-part="item"]') ?? element)
  const text = item.querySelector('[data-part="item-text"]')?.textContent ?? item.textContent
  return {
    value: item.dataset.value ?? "",
    label: (item.dataset.label ?? text ?? "").trim(),
    disabled: item.hasAttribute("data-disabled"),
  }
}
