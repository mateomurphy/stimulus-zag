# Tabs

Tabbed panels with arrow-key navigation and automatic or manual activation.

<Demo src="tabs" />

<<< ../demos/tabs.html

## Parts

`root`, `list`, `trigger`, `content`, `indicator`.

Each `trigger` and its matching `content` share a `data-value`.

## Values

| Attribute                             | Type    | Default        | Description                                   |
| ------------------------------------- | ------- | -------------- | --------------------------------------------- |
| `data-zag-tabs-value-value`           | String  | `""`           | The tab selected by default.                  |
| `data-zag-tabs-orientation-value`     | String  | `"horizontal"` | `"horizontal"` or `"vertical"`.               |
| `data-zag-tabs-activation-mode-value` | String  | `"automatic"`  | `"automatic"` (on focus) or `"manual"`.       |
| `data-zag-tabs-loop-focus-value`      | Boolean | `true`         | Wrap arrow-key focus at the ends.             |
| `data-zag-tabs-deselectable-value`    | Boolean | `false`        | Allow clicking the active tab to deselect it. |

## Events

Emits `zag-tabs:change` — `detail` is `{ value }`.

## Programmatic control

`value` (getter), `select(value)`.
