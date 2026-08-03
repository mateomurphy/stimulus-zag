# Popover

A positioned, dismissable overlay anchored to a trigger — for rich content
that a tooltip can't hold.

<Demo src="popover" />

<<< ../demos/popover.html

## Parts

`trigger`, `indicator`, `anchor`, `positioner`, `arrow`,
`arrow-tip`, `content`, `title`, `description`, `close-trigger`.

## Values

| Attribute                                          | Type    | Default    | Description                               |
| -------------------------------------------------- | ------- | ---------- | ----------------------------------------- |
| `data-zag-popover-open-value`                      | Boolean | `false`    | Open by default.                          |
| `data-zag-popover-modal-value`                     | Boolean | `false`    | Trap focus and block outside interaction. |
| `data-zag-popover-placement-value`                 | String  | `"bottom"` | Popper placement.                         |
| `data-zag-popover-gutter-value`                    | Number  | `8`        | Gap (px) between trigger and content.     |
| `data-zag-popover-auto-focus-value`                | Boolean | `true`     | Focus the content when it opens.          |
| `data-zag-popover-close-on-escape-value`           | Boolean | `true`     | Close on Escape.                          |
| `data-zag-popover-close-on-interact-outside-value` | Boolean | `true`     | Close on outside click.                   |

## Events

Emits `zag-popover:change` — `detail` is `{ open }`.

## Programmatic control

`open()`, `close()`, `isOpen`.
