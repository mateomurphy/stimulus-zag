# Switch

A toggle switch that includes a real hidden `<input type="checkbox">`, so it
submits with a Rails form like any other field.

<Demo src="switch" />

<<< ../demos/switch.html

## Parts

`root`, `control`, `thumb`, `label`, `hidden-input`.

## Values

| Attribute                            | Type    | Default | Description                              |
| ------------------------------------ | ------- | ------- | ---------------------------------------- |
| `data-zag-switch-checked-value`   | Boolean | `false` | Checked by default.                      |
| `data-zag-switch-name-value`      | String  | `""`    | `name` of the hidden input (for forms).  |
| `data-zag-switch-value-value`     | String  | `"on"`  | Submitted value when checked.            |
| `data-zag-switch-disabled-value`  | Boolean | `false` | Disable the switch.                      |
| `data-zag-switch-required-value`  | Boolean | `false` | Mark the field required.                 |
| `data-zag-switch-invalid-value`   | Boolean | `false` | Mark the field invalid.                  |
| `data-zag-switch-read-only-value` | Boolean | `false` | Read-only.                               |

## Events

Emits `zag-switch:change` — `detail` is `{ checked }`.

## Programmatic control

`checked` (getter), `check()`, `uncheck()`, `toggle()`.
