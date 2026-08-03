# Dialog

A modal dialog. Zag handles the focus trap, scroll lock, and dismissal
(escape / click-outside).

<Demo src="dialog" />

<<< ../demos/dialog.html

::: tip
Author `hidden` on `backdrop`, `positioner`, and `content` so the dialog stays
shut before the controller connects — Zag clears it on open. Pair it with the
global `[hidden] { display: none !important; }` rule (see
[Styling](/guide/styling#the-hidden-gotcha)).
:::

## Parts

`trigger`, `backdrop`, `positioner`, `content`, `title`, `description`,
`close-trigger`.

## Values

| Attribute                                         | Type    | Default    | Description                              |
| ------------------------------------------------- | ------- | ---------- | ---------------------------------------- |
| `data-zag-dialog-open-value`                      | Boolean | `false`    | Open by default.                         |
| `data-zag-dialog-role-value`                      | String  | `"dialog"` | `"dialog"` or `"alertdialog"`.           |
| `data-zag-dialog-modal-value`                     | Boolean | `true`     | Trap focus and mark the rest inert.      |
| `data-zag-dialog-close-on-escape-value`           | Boolean | `true`     | Close on the Escape key.                 |
| `data-zag-dialog-close-on-interact-outside-value` | Boolean | `true`     | Close when clicking outside the content. |
| `data-zag-dialog-prevent-scroll-value`            | Boolean | `true`     | Lock body scroll while open.             |
| `data-zag-dialog-trap-focus-value`                | Boolean | `true`     | Keep focus within the dialog.            |

## Events

Emits `zag-dialog:change` — `detail` is `{ open }`.

## Programmatic control

`open()`, `close()`, `isOpen`.
