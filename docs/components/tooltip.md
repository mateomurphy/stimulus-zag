# Tooltip

A tooltip that appears on hover/focus after a delay.

<Demo src="tooltip" />

<<< ../demos/tooltip.html

## Parts

`trigger`, `positioner`, `arrow`, `arrow-tip`, `content`.

## Values

| Attribute                                      | Type    | Default    | Description                           |
| ---------------------------------------------- | ------- | ---------- | ------------------------------------- |
| `data-zag-tooltip-open-value`                  | Boolean | `false`    | Open by default.                      |
| `data-zag-tooltip-open-delay-value`            | Number  | `1000`     | Delay (ms) before showing.            |
| `data-zag-tooltip-close-delay-value`           | Number  | `500`      | Delay (ms) before hiding.             |
| `data-zag-tooltip-placement-value`             | String  | `"bottom"` | Popper placement.                     |
| `data-zag-tooltip-gutter-value`                | Number  | `8`        | Gap (px) between trigger and content. |
| `data-zag-tooltip-interactive-value`           | Boolean | `false`    | Keep open while hovering the content. |
| `data-zag-tooltip-close-on-escape-value`       | Boolean | `true`     | Close on Escape.                      |
| `data-zag-tooltip-close-on-pointer-down-value` | Boolean | `true`     | Close when the trigger is pressed.    |

## Events

Emits `zag-tooltip:change` — `detail` is `{ open }`.

## Programmatic control

`open()`, `close()`, `isOpen`.
