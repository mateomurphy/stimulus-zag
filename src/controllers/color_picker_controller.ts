import * as colorPicker from "@zag-js/color-picker"
import { ZagController, type PartsMap } from "../zag_controller"

type ColorPickerApi = colorPicker.Api

/**
 * Headless color picker — 2D saturation/value area, channel sliders, channel
 * inputs, and swatches.
 *
 * Channel parts read their channel from `data-channel` (on the part, or on a
 * containing `data-part="channel-slider"`). Swatches read their color from
 * `data-value`.
 *
 * Zag sets `position: relative` inline on `area-background` and
 * `channel-slider-track`, so fill their (explicitly sized) wrappers with
 * `h-full w-full` — `absolute inset-0` would be overridden by that inline
 * `position` and the gradient element would collapse to zero height, showing no
 * color.
 *
 * ```html
 * <div data-controller="zag-color-picker" data-part="root"
 *      data-zag-color-picker-value-value="#6366f1">
 *   <button data-part="trigger"><span data-part="value-text"></span></button>
 *   <div data-part="positioner">
 *     <div data-part="content" hidden class="z-50">
 *       <div data-part="area" class="relative h-40 w-full">
 *         <div data-part="area-background" class="h-full w-full"></div>
 *         <div data-part="area-thumb"></div>
 *       </div>
 *       <div data-part="channel-slider" data-channel="hue" class="relative h-3">
 *         <div data-part="channel-slider-track" class="h-full w-full"></div>
 *         <div data-part="channel-slider-thumb"></div>
 *       </div>
 *       <input data-part="channel-input" data-channel="hex" />
 *     </div>
 *   </div>
 *   <input data-part="hidden-input" />
 * </div>
 * ```
 *
 * Emits `zag-color-picker:change` with `detail` `{ value, valueAsString }`
 * (`value` is a hex string).
 */
export class ColorPickerController extends ZagController<ColorPickerApi> {
  static identifier = "zag-color-picker"

  static values = {
    value: { type: String, default: "#000000" },
    format: { type: String, default: "rgba" },
    name: { type: String, default: "" },
    open: { type: Boolean, default: false },
    inline: { type: Boolean, default: false },
    closeOnSelect: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
  }

  declare readonly valueValue: string
  declare readonly formatValue: string
  declare readonly nameValue: string
  declare readonly openValue: boolean
  declare readonly inlineValue: boolean
  declare readonly closeOnSelectValue: boolean
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean

  static parts: PartsMap<ColorPickerApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    control: (api) => api.getControlProps(),
    trigger: (api) => api.getTriggerProps(),
    valueText: (api) => api.getValueTextProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    area: (api) => api.getAreaProps(),
    areaBackground: (api) => api.getAreaBackgroundProps(),
    areaThumb: (api) => api.getAreaThumbProps(),
    eyeDropperTrigger: (api) => api.getEyeDropperTriggerProps(),
    swatchGroup: (api) => api.getSwatchGroupProps(),
    hiddenInput: (api) => api.getHiddenInputProps(),
    channelSlider: { each: (api, el) => api.getChannelSliderProps({ channel: channelOf(el) }) },
    channelSliderTrack: {
      each: (api, el) => api.getChannelSliderTrackProps({ channel: channelOf(el) }),
    },
    channelSliderThumb: {
      each: (api, el) => api.getChannelSliderThumbProps({ channel: channelOf(el) }),
    },
    channelInput: { each: (api, el) => api.getChannelInputProps({ channel: channelOf(el) }) },
    swatch: { each: (api, el) => api.getSwatchProps({ value: el.dataset.value ?? "" }) },
    swatchTrigger: {
      each: (api, el) => api.getSwatchTriggerProps({ value: el.dataset.value ?? "" }),
    },
    swatchIndicator: {
      each: (api, el) => api.getSwatchIndicatorProps({ value: el.dataset.value ?? "" }),
    },
  }

  protected machine: colorPicker.Machine = colorPicker.machine
  protected connectApi = colorPicker.connect

  protected get machineProps() {
    return {
      defaultValue: colorPicker.parse(this.valueValue),
      defaultFormat: this.formatValue as colorPicker.Props["format"],
      inline: this.inlineValue,
      closeOnSelect: this.closeOnSelectValue,
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      defaultOpen: this.openValue,
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: colorPicker.ValueChangeDetails) => {
        this.dispatch("change", {
          detail: { value: details.value.toString("hex"), valueAsString: details.valueAsString },
        })
      },
      onValueChangeEnd: (details: colorPicker.ValueChangeDetails) => {
        this.dispatch("change-end", {
          detail: { value: details.value.toString("hex"), valueAsString: details.valueAsString },
        })
      },
      onOpenChange: (details: { open: boolean }) => {
        this.dispatch("open-change", { detail: details })
      },
    }
  }

  /** The current color as a hex string. */
  get value(): string {
    return this.api?.value.toString("hex") ?? ""
  }

  /** The current color in the active format (e.g. `rgba(...)`). */
  get valueAsString(): string {
    return this.api?.valueAsString ?? ""
  }

  setValue(value: string): void {
    this.api?.setValue(value)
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

  formatValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}

/** Resolve the color channel for a channel-slider part or channel input. */
function channelOf(element: HTMLElement): colorPicker.ChannelProps["channel"] {
  const slider = element.closest<HTMLElement>('[data-part="channel-slider"]')
  const channel = element.dataset.channel ?? slider?.dataset.channel ?? "hue"
  return channel as colorPicker.ChannelProps["channel"]
}
