# Editable

Inline-editable text: a preview that becomes an input on activation, with
submit/cancel.

<Demo src="editable" />

<<< ../demos/editable.html

## Parts

`root`, `label`, `area`, `preview`, `input`, `control`,
`edit-trigger`, `submit-trigger`, `cancel-trigger`.

## Values

| Attribute                                     | Type    | Default   | Description                                   |
| --------------------------------------------- | ------- | --------- | --------------------------------------------- |
| `data-zag-editable-value-value`            | String  | `""`      | Initial value.                                |
| `data-zag-editable-placeholder-value`      | String  | `""`      | Placeholder when empty.                       |
| `data-zag-editable-activation-mode-value`  | String  | `"click"` | `"focus"`, `"dblclick"`, `"click"`, `"none"`. |
| `data-zag-editable-submit-mode-value`      | String  | `"both"`  | `"enter"`, `"blur"`, `"both"`, `"none"`.      |
| `data-zag-editable-select-on-focus-value`  | Boolean | `true`    | Select text when editing starts.              |
| `data-zag-editable-max-length-value`       | Number  | `0`       | Max characters (0 = unlimited).               |
| `data-zag-editable-name-value`             | String  | `""`      | `name` for form submission.                   |
| `data-zag-editable-disabled-value`         | Boolean | `false`   | Disable editing.                              |
| `data-zag-editable-read-only-value`        | Boolean | `false`   | Read-only.                                    |
| `data-zag-editable-required-value`         | Boolean | `false`   | Mark required.                                |

## Events

Emits `zag-editable:change` (while editing) and
`zag-editable:commit` (on commit) — both `{ value }`.

## Programmatic control

`value` (getter), `editing` (getter), `setValue(v)`,
`edit()`, `submit()`, `cancel()`.
