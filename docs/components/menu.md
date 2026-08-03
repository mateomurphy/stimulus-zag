# Menu

A dropdown menu with full keyboard support, typeahead, and positioning.

<Demo src="menu" />

<<< ../demos/menu.html

## Parts

`trigger`, `indicator`, `positioner`, `content`, `item`, `separator`, `arrow`,
`arrow-tip`.

Each `item` carries a `data-value`; add `data-disabled` to disable one.

## Values

| Attribute                             | Type    | Default          | Description                            |
| ------------------------------------- | ------- | ---------------- | -------------------------------------- |
| `data-zag-menu-placement-value`       | String  | `"bottom-start"` | Popper placement of the content.       |
| `data-zag-menu-gutter-value`          | Number  | `8`              | Gap (px) between trigger and content.  |
| `data-zag-menu-close-on-select-value` | Boolean | `true`           | Close the menu after choosing an item. |
| `data-zag-menu-loop-focus-value`      | Boolean | `false`          | Wrap keyboard focus at the ends.       |

## Events

Emits `zag-menu:select` — a `CustomEvent` whose `detail` is `{ value }` for the
chosen item.

```js
element.addEventListener("zag-menu:select", (e) => console.log(e.detail.value))
```

## Programmatic control

From another Stimulus controller (via
[outlets](https://stimulus.hotwired.dev/reference/outlets) or
`getControllerForElementAndIdentifier`): `open()`, `close()`, `isOpen`.
