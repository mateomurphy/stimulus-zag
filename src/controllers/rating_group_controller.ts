import * as rating from "@zag-js/rating-group"
import { ZagController, type PartsMap } from "../zag_controller"

type RatingGroupApi = rating.Api

/**
 * Headless rating group (star rating). Includes a real hidden input so it
 * submits with a Rails form.
 *
 * ```html
 * <div data-controller="zag-rating-group" data-part="root"
 *      data-zag-rating-group-name-value="rating">
 *   <span data-part="label">Rate us</span>
 *   <div data-part="control">
 *     <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
 *     <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
 *     <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
 *     <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
 *     <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
 *   </div>
 *   <input data-part="hidden-input" />
 * </div>
 * ```
 *
 * Item index comes from DOM order, so just list `count` items. Emits
 * `zag-rating-group:change` with `detail` `{ value }`.
 */
export class RatingGroupController extends ZagController<RatingGroupApi> {
  static identifier = "zag-rating-group"

  static values = {
    value: { type: Number, default: 0 },
    count: { type: Number, default: 5 },
    name: { type: String, default: "" },
    allowHalf: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
  }

  declare readonly valueValue: number
  declare readonly countValue: number
  declare readonly nameValue: string
  declare readonly allowHalfValue: boolean
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean

  static parts: PartsMap<RatingGroupApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
    item: { each: (api, el) => api.getItemProps({ index: itemIndex(el) }) },
  }

  protected machine: rating.Machine = rating.machine
  protected connectApi = rating.connect

  protected get machineProps() {
    return {
      count: this.countValue,
      allowHalf: this.allowHalfValue,
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      ...(this.valueValue ? { defaultValue: this.valueValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: rating.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The current rating (`0` when unrated — Zag uses `-1` internally). */
  get value(): number {
    const value = this.api?.value ?? 0
    return value < 0 ? 0 : value
  }

  /** Set the rating. */
  setValue(value: number): void {
    this.api?.setValue(value)
  }

  countValueChanged(): void {
    this.reconfigure()
  }

  allowHalfValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }

  requiredValueChanged(): void {
    this.reconfigure()
  }
}

/** 1-based index of a rating item, from its position among sibling items. */
function itemIndex(element: HTMLElement): number {
  const scope = element.closest<HTMLElement>('[data-part="control"]') ?? element.parentElement
  const items = Array.from(scope?.querySelectorAll<HTMLElement>('[data-part="item"]') ?? [])
  return items.indexOf(element) + 1
}
