# Hover Card

A rich preview that opens on hover/focus of the trigger (e.g. profile
hovercards), with open/close delays.

<Demo src="hover-card" />

<<< ../demos/hover-card.html

## Parts

`trigger`, `positioner`, `arrow`, `arrow-tip`, `content`.

## Values

| Attribute                               | Type    | Default    | Description                           |
| --------------------------------------- | ------- | ---------- | ------------------------------------- |
| `data-zag-hover-card-open-value`        | Boolean | `false`    | Open by default.                      |
| `data-zag-hover-card-open-delay-value`  | Number  | `700`      | Delay (ms) before opening.            |
| `data-zag-hover-card-close-delay-value` | Number  | `300`      | Delay (ms) before closing.            |
| `data-zag-hover-card-placement-value`   | String  | `"bottom"` | Popper placement.                     |
| `data-zag-hover-card-gutter-value`      | Number  | `8`        | Gap (px) between trigger and content. |

## Events

Emits `zag-hover-card:change` — `detail` is `{ open }`.

## Programmatic control

`open()`, `close()`, `isOpen`.
