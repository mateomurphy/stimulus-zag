# Checkbox

A checkbox (with a real hidden input for form submission). Supports an
`"indeterminate"` state.

<Demo src="checkbox" />

<<< ../demos/checkbox.html

## Parts

`root`, `control`, `indicator`, `label`, `hidden-input`.

## Values

| Attribute                              | Type    | Default | Description                              |
| -------------------------------------- | ------- | ------- | ---------------------------------------- |
| `data-zag-checkbox-checked-value`   | Boolean | `false` | Checked by default.                      |
| `data-zag-checkbox-name-value`      | String  | `""`    | `name` of the hidden input (for forms).  |
| `data-zag-checkbox-value-value`     | String  | `"on"`  | Submitted value when checked.            |
| `data-zag-checkbox-disabled-value`  | Boolean | `false` | Disable the checkbox.                    |
| `data-zag-checkbox-required-value`  | Boolean | `false` | Mark the field required.                 |
| `data-zag-checkbox-invalid-value`   | Boolean | `false` | Mark the field invalid.                  |
| `data-zag-checkbox-read-only-value` | Boolean | `false` | Read-only.                               |

## Events

Emits `zag-checkbox:change` — `detail` is `{ checked }` (which
may be `"indeterminate"`).

## Programmatic control

`checked` (getter), `check()`, `uncheck()`, `toggle()`.
