# Clipboard

A "copy to clipboard" control with a copied indicator.

<Demo src="clipboard" />

<<< ../demos/clipboard.html

## Parts

`root`, `label`, `control`, `input`, `trigger`, `indicator`.

## Values

| Attribute                             | Type   | Default | Description                            |
| ------------------------------------- | ------ | ------- | -------------------------------------- |
| `data-zag-clipboard-value-value`   | String | `""`    | The text to copy.                      |
| `data-zag-clipboard-timeout-value` | Number | `3000`  | How long the copied state lasts (ms).  |

## Events

Emits `zag-clipboard:copy` — `detail` is `{ copied }`.

## Programmatic control

`copied` (getter), `value` (getter), `setValue(text)`,
`copy()`.
