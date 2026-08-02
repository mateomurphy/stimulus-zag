# Collapsible

A single show/hide region (the disclosure primitive behind FAQ rows, "show
more" sections, etc.).

<Demo src="collapsible" />

<<< ../demos/collapsible.html

## Parts

`root`, `trigger`, `content`, `indicator`.

## Values

| Attribute                                | Type    | Default | Description        |
| ---------------------------------------- | ------- | ------- | ------------------ |
| `data-zag-collapsible-open-value`     | Boolean | `false` | Open by default.   |
| `data-zag-collapsible-disabled-value` | Boolean | `false` | Disable toggling.  |

## Events

Emits `zag-collapsible:change` — `detail` is `{ open }`.

## Programmatic control

`open()`, `close()`, `isOpen`.
