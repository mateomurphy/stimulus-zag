# Angle Slider

A circular dial for choosing an angle (0–360°), with a hidden input for forms.

<Demo src="angle-slider" />

<<< ../demos/angle-slider.html

Zag rotates the thumb by `--angle` and leaves the geometry to your CSS: park the
thumb at 12 o'clock and set its `transform-origin` to the centre of the control
(above, half of a 96px control less its 2px border), or the knob spins in place
instead of orbiting the dial.

`value-text` is filled in for you with the angle (`"45deg"`).

## Parts

`root`, `label`, `control`, `thumb`, `value-text`, `hidden-input`,
`marker-group`, `marker`.

## Values

| Attribute                               | Type    | Default | Description                 |
| --------------------------------------- | ------- | ------- | --------------------------- |
| `data-zag-angle-slider-value-value`     | Number  | `0`     | Initial angle (degrees).    |
| `data-zag-angle-slider-step-value`      | Number  | `1`     | Step increment.             |
| `data-zag-angle-slider-name-value`      | String  | `""`    | `name` for form submission. |
| `data-zag-angle-slider-disabled-value`  | Boolean | `false` | Disable the dial.           |
| `data-zag-angle-slider-read-only-value` | Boolean | `false` | Read-only.                  |
| `data-zag-angle-slider-invalid-value`   | Boolean | `false` | Mark invalid.               |

## Events

Emits `zag-angle-slider:change` — `detail` is `{ value }`.

## Programmatic control

`value` (getter), `setValue(degrees)`.
