# Color Picker

A color picker with a saturation/value area, channel sliders, channel inputs,
and swatches. Channel parts read `data-channel` (on the part or a containing
`data-part="channel-slider"`); swatches read `data-value`.

<Demo src="color-picker" />

<<< ../demos/color-picker.html

::: warning Sizing the gradients
Zag sets `position: relative` inline on `area-background` and
`channel-slider-track`, so fill their parent with `h-full w-full` — an
`absolute inset-0` would be defeated by that inline `position` and the element
would collapse to zero height, showing no color. Give the `area` and
`channel-slider` wrappers an explicit height (e.g. `h-40`, `h-3`).
:::

## Parts

`root`, `label`, `control`, `trigger`, `value-text`, `positioner`, `content`,
`area`, `area-background`, `area-thumb`, `channel-slider`,
`channel-slider-track`, `channel-slider-thumb`, `channel-input`, `swatch-group`,
`swatch`, `swatch-trigger`, `swatch-indicator`, `eye-dropper-trigger`,
`hidden-input`.

## Values

| Attribute                                     | Type    | Default     | Description                    |
| --------------------------------------------- | ------- | ----------- | ------------------------------ |
| `data-zag-color-picker-value-value`           | String  | `"#000000"` | Initial color (hex).           |
| `data-zag-color-picker-format-value`          | String  | `"rgba"`    | `"rgba"`, `"hsla"`, `"hsba"`.  |
| `data-zag-color-picker-name-value`            | String  | `""`        | `name` for form submission.    |
| `data-zag-color-picker-open-value`            | Boolean | `false`     | Open by default.               |
| `data-zag-color-picker-inline-value`          | Boolean | `false`     | Always-open inline picker.     |
| `data-zag-color-picker-close-on-select-value` | Boolean | `false`     | Close after choosing a swatch. |
| `data-zag-color-picker-disabled-value`        | Boolean | `false`     | Disable the picker.            |
| `data-zag-color-picker-read-only-value`       | Boolean | `false`     | Read-only.                     |
| `data-zag-color-picker-required-value`        | Boolean | `false`     | Mark required.                 |

## Events

Emits `zag-color-picker:change` and `:change-end`
(`{ value, valueAsString }`, `value` is hex) and `:open-change`.

## Programmatic control

`value` (getter, hex), `valueAsString` (getter), `setValue(color)`, `open()`,
`close()`, `isOpen`.
