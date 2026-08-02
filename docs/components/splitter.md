# Splitter

Resizable split panels. Panels carry `data-panel-id`; resize triggers carry
`data-id` naming the two adjacent panels (`"a:b"`). The `panels` config is
derived from the DOM.

<Demo src="splitter" />

<<< ../demos/splitter.html

## Parts

`root`, `panel`, `resize-trigger`, `resize-trigger-indicator`.

## Values

| Attribute                                | Type   | Default        | Description                     |
| ---------------------------------------- | ------ | -------------- | ------------------------------- |
| `data-zag-splitter-size-value`        | Array  | `[]`           | Initial panel sizes (%) (JSON). |
| `data-zag-splitter-orientation-value` | String | `"horizontal"` | `"horizontal"` or `"vertical"`. |

## Events

Emits `zag-splitter:resize` — `detail` is `{ size }`.

## Programmatic control

`sizes` (getter), `setSizes(number[])`.
