# Number Input

A number field with increment/decrement steppers, clamping, and keyboard/scroll
support.

<Demo src="number-input" />

<<< ../demos/number-input.html

## Parts

`root`, `label`, `control`, `input`, `value-text`,
`increment-trigger`, `decrement-trigger`, `scrubber`.

## Values

| Attribute                                          | Type    | Default | Description                         |
| -------------------------------------------------- | ------- | ------- | ----------------------------------- |
| `data-zag-number-input-value-value`             | Number  | `0`     | Initial value.                      |
| `data-zag-number-input-min-value`               | Number  | (−∞)    | Minimum value.                      |
| `data-zag-number-input-max-value`               | Number  | (+∞)    | Maximum value.                      |
| `data-zag-number-input-step-value`              | Number  | `1`     | Step increment.                     |
| `data-zag-number-input-name-value`              | String  | `""`    | `name` for form submission.         |
| `data-zag-number-input-allow-mouse-wheel-value` | Boolean | `false` | Change value on scroll.             |
| `data-zag-number-input-clamp-value-on-blur-value` | Boolean | `true` | Clamp to min/max on blur.           |
| `data-zag-number-input-disabled-value`          | Boolean | `false` | Disable the input.                  |
| `data-zag-number-input-required-value`          | Boolean | `false` | Mark the field required.            |
| `data-zag-number-input-invalid-value`           | Boolean | `false` | Mark the field invalid.             |
| `data-zag-number-input-read-only-value`         | Boolean | `false` | Read-only.                          |

## Events

Emits `zag-number-input:change` — `detail` is `{ value, valueAsNumber }`.

## Programmatic control

`value` (getter), `valueAsString` (getter),
`setValue(n)`, `increment()`, `decrement()`.
