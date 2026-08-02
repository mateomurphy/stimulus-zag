# Toggle Group

A set of toggle buttons (e.g. a text-formatting toolbar), single- or
multiple-select, with roving-focus keyboard navigation.

<Demo src="toggle-group" />

<<< ../demos/toggle-group.html

## Parts

`root`, `item` (each with a `data-value`).

## Values

| Attribute                                       | Type    | Default        | Description                             |
| ----------------------------------------------- | ------- | -------------- | --------------------------------------- |
| `data-zag-toggle-group-value-value`          | Array   | `[]`           | Pressed value(s) by default (JSON).     |
| `data-zag-toggle-group-multiple-value`       | Boolean | `false`        | Allow multiple items pressed.           |
| `data-zag-toggle-group-disabled-value`       | Boolean | `false`        | Disable the group.                      |
| `data-zag-toggle-group-orientation-value`    | String  | `"horizontal"` | `"horizontal"` or `"vertical"`.         |
| `data-zag-toggle-group-loop-focus-value`     | Boolean | `true`         | Wrap arrow-key focus.                   |
| `data-zag-toggle-group-roving-focus-value`   | Boolean | `true`         | Use roving tabindex.                    |
| `data-zag-toggle-group-deselectable-value`   | Boolean | `true`         | Allow toggling an item back off.        |

## Events

Emits `zag-toggle-group:change` — `detail` is `{ value: string[] }`.

## Programmatic control

`value` (getter), `setValue(value)`.
