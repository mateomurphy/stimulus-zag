# Time Picker

A time picker with hour/minute/(second)/period columns. Column cells are dynamic,
so you mark each column with `data-unit` and provide a cell `<template>`.

<Demo src="time-picker" />

<<< ../demos/time-picker.html

## Parts

`root`, `label`, `control`, `input`, `trigger`, `clear-trigger`,
`positioner`, `content`, `column`, `cell`, `spacer`.

**Targets:** `cellTemplate`. Columns carry `data-unit`
(`hour`/`minute`/`second`/`period`).

## Values

| Attribute                                     | Type    | Default | Description                     |
| --------------------------------------------- | ------- | ------- | ------------------------------- |
| `data-zag-time-picker-value-value`         | String  | `""`    | Initial time (`"HH:mm"`).       |
| `data-zag-time-picker-allow-seconds-value` | Boolean | `false` | Include a seconds column.       |
| `data-zag-time-picker-open-value`          | Boolean | `false` | Open by default.                |
| `data-zag-time-picker-name-value`          | String  | `""`    | `name` for form submission.     |
| `data-zag-time-picker-disabled-value`      | Boolean | `false` | Disable the picker.             |
| `data-zag-time-picker-read-only-value`     | Boolean | `false` | Read-only.                      |

## Events

Emits `zag-time-picker:change` (`{ value }`, 24-hour) and
`:open-change`.

## Programmatic control

`value` (getter, 24-hour `HH:mm:ss`), `setValue(time)`,
`open()`, `close()`, `isOpen`.
