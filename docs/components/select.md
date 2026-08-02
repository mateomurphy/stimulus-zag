# Select

A custom, accessible dropdown select backed by a real hidden `<select>` for form
submission. Options are authored as `item` parts carrying `data-value`; stimulus-zag
builds the Zag collection from them and stamps matching `<option>`s into the
hidden select.

<Demo src="select" />

<<< ../demos/select.html

## Parts

`root`, `label`, `control`, `trigger`, `value-text`, `indicator`,
`clear-trigger`, `positioner`, `content`, `list`, `item`, `item-text`,
`item-indicator`, `hidden-select`.

## Values

| Attribute                                  | Type    | Default          | Description                          |
| ------------------------------------------ | ------- | ---------------- | ------------------------------------ |
| `data-zag-select-value-value`           | Array   | `[]`             | Selected value(s) by default (JSON). |
| `data-zag-select-multiple-value`        | Boolean | `false`          | Allow selecting multiple items.      |
| `data-zag-select-name-value`            | String  | `""`             | `name` of the hidden select.         |
| `data-zag-select-placement-value`       | String  | `"bottom-start"` | Popper placement.                    |
| `data-zag-select-close-on-select-value` | Boolean | `true`           | Close after choosing (single).       |
| `data-zag-select-loop-focus-value`      | Boolean | `false`          | Wrap keyboard focus.                 |
| `data-zag-select-disabled-value`        | Boolean | `false`          | Disable the select.                  |
| `data-zag-select-required-value`        | Boolean | `false`          | Mark the field required.             |
| `data-zag-select-invalid-value`         | Boolean | `false`          | Mark the field invalid.              |
| `data-zag-select-read-only-value`       | Boolean | `false`          | Read-only.                           |

## Events

Emits `zag-select:change` (`{ value, items }`) and
`zag-select:open-change` (`{ open }`).

## Programmatic control

`value` (getter), `valueAsString` (getter),
`setValue(string[])`, `clear()`, `open()`, `close()`, `isOpen`.
