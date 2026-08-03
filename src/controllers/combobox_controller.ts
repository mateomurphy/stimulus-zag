import * as combobox from "@zag-js/combobox"
import { ZagController, type PartsMap } from "../zag_controller"

type ComboboxApi = combobox.Api
interface Option {
  value: string
  label: string
  disabled: boolean
}

/**
 * Headless combobox — an autocomplete text input with a filtered list.
 *
 * Options are authored as `item` parts carrying `data-value`; stimulus-zag builds the
 * Zag collection from them and filters it client-side as you type (matching the
 * label, case-insensitive), hiding items that don't match.
 *
 * ```html
 * <div data-controller="zag-combobox" data-part="root">
 *   <label data-part="label">Fruit</label>
 *   <div data-part="control">
 *     <input data-part="input" />
 *     <button data-part="trigger">▾</button>
 *   </div>
 *   <div data-part="positioner">
 *     <ul data-part="content" hidden class="z-50">
 *       <li data-part="item" data-value="apple"><span data-part="item-text">Apple</span></li>
 *       <li data-part="item" data-value="banana"><span data-part="item-text">Banana</span></li>
 *     </ul>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-combobox:change` (`{ value, items }`),
 * `zag-combobox:input` (`{ inputValue }`) and `zag-combobox:open-change`.
 */
export class ComboboxController extends ZagController<ComboboxApi> {
  static identifier = "zag-combobox"

  static values = {
    value: { type: Array, default: [] as string[] },
    multiple: { type: Boolean, default: false },
    name: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    inputBehavior: { type: String, default: "none" },
    openOnClick: { type: Boolean, default: true },
    allowCustomValue: { type: Boolean, default: false },
    loopFocus: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
  }

  declare readonly valueValue: string[]
  declare readonly multipleValue: boolean
  declare readonly nameValue: string
  declare readonly placeholderValue: string
  declare readonly inputBehaviorValue: string
  declare readonly openOnClickValue: boolean
  declare readonly allowCustomValueValue: boolean
  declare readonly loopFocusValue: boolean
  declare readonly disabledValue: boolean
  declare readonly requiredValue: boolean
  declare readonly invalidValue: boolean
  declare readonly readOnlyValue: boolean

  static parts: PartsMap<ComboboxApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    input: (api) => api.getInputProps(),
    trigger: (api) => api.getTriggerProps(),
    clearTrigger: (api) => api.getClearTriggerProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    list: (api) => api.getListProps(),
    item: { each: (api, el) => api.getItemProps({ item: option(el) }) },
    itemText: { each: (api, el) => api.getItemTextProps({ item: option(el) }) },
    itemIndicator: { each: (api, el) => api.getItemIndicatorProps({ item: option(el) }) },
  }

  protected machine: combobox.Machine = combobox.machine
  protected connectApi = combobox.connect

  private filterText = ""
  private collectionCache?: {
    key: string
    collection: ReturnType<typeof combobox.collection<Option>>
  }

  protected get machineProps() {
    return {
      collection: this.collection,
      multiple: this.multipleValue,
      placeholder: this.placeholderValue,
      inputBehavior: this.inputBehaviorValue as combobox.Props["inputBehavior"],
      openOnClick: this.openOnClickValue,
      allowCustomValue: this.allowCustomValueValue,
      loopFocus: this.loopFocusValue,
      disabled: this.disabledValue,
      required: this.requiredValue,
      invalid: this.invalidValue,
      readOnly: this.readOnlyValue,
      ...(this.valueValue.length ? { defaultValue: this.valueValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: combobox.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
      onInputValueChange: (details: combobox.InputValueChangeDetails) => {
        this.filterText = details.inputValue
        this.dispatch("input", { detail: details })
        // Re-filter after the current transition settles (avoids reentrancy).
        queueMicrotask(() => this.reconfigure())
      },
      onOpenChange: (details: { open: boolean }) => {
        this.dispatch("open-change", { detail: details })
      },
    }
  }

  /** Hide items that fall outside the current (filtered) collection. */
  protected prepare(api: ComboboxApi): void {
    const values = new Set(api.collection.getValues())
    for (const el of this.element.querySelectorAll<HTMLElement>('[data-part="item"]')) {
      el.hidden = !values.has(el.dataset.value ?? "")
    }
  }

  // ── Programmatic control ────────────────────────────────────────────────

  get value(): string[] {
    return this.api?.value ?? []
  }

  get inputValue(): string {
    return this.api?.inputValue ?? ""
  }

  setValue(value: string[]): void {
    this.api?.setValue(value)
  }

  setInputValue(value: string): void {
    this.api?.setInputValue(value)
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

  // ── Collection + filtering ──────────────────────────────────────────────

  private get allOptions(): Option[] {
    return Array.from(this.element.querySelectorAll<HTMLElement>('[data-part="item"]')).map(option)
  }

  private get collection() {
    const all = this.allOptions
    const query = this.filterText.trim().toLowerCase()
    const items = query ? all.filter((o) => o.label.toLowerCase().includes(query)) : all
    const key = `${query}|${JSON.stringify(all)}`
    if (this.collectionCache?.key !== key) {
      this.collectionCache = { key, collection: combobox.collection({ items }) }
    }
    return this.collectionCache.collection
  }

  multipleValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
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
