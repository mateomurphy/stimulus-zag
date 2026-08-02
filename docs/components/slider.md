# Slider

A single- or multi-thumb (range) slider.

<Demo src="slider" />

<<< ../demos/slider.html

For a range, render one `thumb` (each with its own `hidden-input`) per value;
thumb order maps to value order.

## Parts

`root`, `label`, `control`, `track`, `range`, `thumb`,
`hidden-input`, `value-text`, `marker-group`, `marker`.

## Values

| Attribute                               | Type    | Default        | Description                     |
| --------------------------------------- | ------- | -------------- | ------------------------------- |
| `data-zag-slider-value-value`        | Array   | `[0]`          | Thumb value(s) (JSON).          |
| `data-zag-slider-min-value`          | Number  | `0`            | Minimum value.                  |
| `data-zag-slider-max-value`          | Number  | `100`          | Maximum value.                  |
| `data-zag-slider-step-value`         | Number  | `1`            | Step increment.                 |
| `data-zag-slider-orientation-value`  | String  | `"horizontal"` | `"horizontal"` or `"vertical"`. |
| `data-zag-slider-name-value`         | String  | `""`           | `name` for form submission.     |
| `data-zag-slider-disabled-value`     | Boolean | `false`        | Disable the slider.             |
| `data-zag-slider-read-only-value`    | Boolean | `false`        | Read-only.                      |

## Events

Emits `zag-slider:change` (`{ value: number[] }`) while dragging
and `zag-slider:change-end` when dragging stops.

## Programmatic control

`value` (getter), `setValue(number[])`.
