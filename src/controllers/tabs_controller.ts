import * as tabs from "@zag-js/tabs"
import { ZagController, type PartsMap } from "../zag_controller"

type TabsApi = tabs.Api

/**
 * Headless tabs.
 *
 * ```html
 * <div data-controller="zag-tabs" data-part="root"
 *      data-zag-tabs-value-value="account">
 *   <div data-part="list" class="flex gap-2">
 *     <button data-part="trigger" data-value="account" class="...">Account</button>
 *     <button data-part="trigger" data-value="billing" class="...">Billing</button>
 *   </div>
 *   <div data-part="content" data-value="account" class="...">…</div>
 *   <div data-part="content" data-value="billing" class="...">…</div>
 * </div>
 * ```
 *
 * Each `trigger` and `content` carries a `data-value` that pairs them up.
 * Emits `zag-tabs:change` with `detail` `{ value }`.
 */
export class TabsController extends ZagController<TabsApi> {
  static identifier = "zag-tabs"

  static values = {
    value: { type: String, default: "" },
    orientation: { type: String, default: "horizontal" },
    activationMode: { type: String, default: "automatic" },
    loopFocus: { type: Boolean, default: true },
    deselectable: { type: Boolean, default: false },
  }

  declare readonly valueValue: string
  declare readonly orientationValue: string
  declare readonly activationModeValue: string
  declare readonly loopFocusValue: boolean
  declare readonly deselectableValue: boolean

  static parts: PartsMap<TabsApi> = {
    root: (api) => api.getRootProps(),
    list: (api) => api.getListProps(),
    indicator: (api) => api.getIndicatorProps(),
    trigger: {
      each: (api, el) =>
        api.getTriggerProps({
          value: el.dataset.value ?? "",
          disabled: el.hasAttribute("data-disabled"),
        }),
    },
    content: { each: (api, el) => api.getContentProps({ value: el.dataset.value ?? "" }) },
  }

  protected machine: tabs.Machine = tabs.machine
  protected connectApi = tabs.connect

  protected get machineProps() {
    return {
      orientation: this.orientationValue as tabs.Props["orientation"],
      activationMode: this.activationModeValue as tabs.Props["activationMode"],
      loopFocus: this.loopFocusValue,
      deselectable: this.deselectableValue,
      ...(this.valueValue ? { defaultValue: this.valueValue } : {}),
      onValueChange: (details: tabs.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The currently selected tab value, or `null`. */
  get value(): string | null {
    return this.api?.value ?? null
  }

  /** Select a tab by value. */
  select(value: string): void {
    this.api?.setValue(value)
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }

  activationModeValueChanged(): void {
    this.reconfigure()
  }

  loopFocusValueChanged(): void {
    this.reconfigure()
  }

  deselectableValueChanged(): void {
    this.reconfigure()
  }
}
