# Combobox

An autocomplete text input with a filtered list. Options are authored as `item`
parts with `data-value`; stimulus-zag builds the collection from them and filters it
client-side as you type (case-insensitive label match), hiding non-matches.

<Demo src="combobox" />

<<< ../demos/combobox.html

## Parts

`root`, `label`, `control`, `input`, `trigger`, `clear-trigger`,
`positioner`, `content`, `list`, `item`, `item-text`, `item-indicator`.

## Values

| Attribute                                      | Type    | Default  | Description                                     |
| ---------------------------------------------- | ------- | -------- | ----------------------------------------------- |
| `data-zag-combobox-value-value`             | Array   | `[]`     | Selected value(s) by default (JSON).            |
| `data-zag-combobox-multiple-value`          | Boolean | `false`  | Allow multiple selections.                      |
| `data-zag-combobox-name-value`              | String  | `""`     | `name` for form submission.                     |
| `data-zag-combobox-placeholder-value`       | String  | `""`     | Input placeholder.                              |
| `data-zag-combobox-input-behavior-value`    | String  | `"none"` | `"none"`, `"autohighlight"`, `"autocomplete"`.  |
| `data-zag-combobox-open-on-click-value`     | Boolean | `true`   | Open the list when the input is clicked.        |
| `data-zag-combobox-allow-custom-value-value`| Boolean | `false`  | Accept values not in the list.                  |
| `data-zag-combobox-loop-focus-value`        | Boolean | `false`  | Wrap keyboard focus.                            |
| `data-zag-combobox-disabled-value`          | Boolean | `false`  | Disable the combobox.                           |
| `data-zag-combobox-required-value`          | Boolean | `false`  | Mark required.                                  |
| `data-zag-combobox-invalid-value`           | Boolean | `false`  | Mark invalid.                                   |
| `data-zag-combobox-read-only-value`         | Boolean | `false`  | Read-only.                                      |

## Events

Emits `zag-combobox:change` (`{ value, items }`),
`zag-combobox:input` (`{ inputValue }`), and `zag-combobox:open-change`.

## Programmatic control

`value` (getter), `inputValue` (getter),
`setValue(string[])`, `setInputValue(text)`, `clear()`, `open()`, `close()`,
`isOpen`.
