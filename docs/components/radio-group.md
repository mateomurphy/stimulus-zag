# Radio Group

A group of radio buttons. Each item includes a real hidden `<input type="radio">`
so the group submits with a Rails form.

<Demo src="radio-group" />

<<< ../demos/radio-group.html

## Parts

`root`, `label`, `indicator`, `item`, `item-text`, `item-control`,
`item-hidden-input`. Each `item` carries a `data-value`.

## Values

| Attribute                                    | Type    | Default      | Description                              |
| -------------------------------------------- | ------- | ------------ | ---------------------------------------- |
| `data-zag-radio-group-value-value`        | String  | `""`         | Item selected by default.                |
| `data-zag-radio-group-name-value`         | String  | `""`         | `name` of the radio inputs (for forms).  |
| `data-zag-radio-group-orientation-value`  | String  | `"vertical"` | `"vertical"` or `"horizontal"`.          |
| `data-zag-radio-group-disabled-value`     | Boolean | `false`      | Disable the group.                       |
| `data-zag-radio-group-required-value`     | Boolean | `false`      | Mark the field required.                 |
| `data-zag-radio-group-invalid-value`      | Boolean | `false`      | Mark the field invalid.                  |
| `data-zag-radio-group-read-only-value`    | Boolean | `false`      | Read-only.                               |

## Events

Emits `zag-radio-group:change` — `detail` is `{ value }`.

## Programmatic control

`value` (getter), `select(value)`.
