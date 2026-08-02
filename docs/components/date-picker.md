# Date Picker

A single-date calendar picker. The day grid is dynamic, so you provide
`<template>`s for a weekday header, a week row, and a day cell; stimulus-zag renders
the month from Zag's calendar model and re-applies today/selected/disabled state.

<Demo src="date-picker" />

<<< ../demos/date-picker.html

> Uses `div`s with ARIA roles (Zag sets `role="grid"`/`gridcell`) so the grid
> works with any template. A real `<table>` works in browsers too.

## Parts

`root`, `label`, `control`, `input`, `trigger`, `clear-trigger`,
`positioner`, `content`, `view-control`, `prev-trigger`, `next-trigger`,
`view-trigger`, `range-text`, `table`, `table-head`, `table-body`, `table-row`,
`table-cell`, `table-cell-trigger`.

**Targets:** `weekdays`, `weekdayTemplate`, `weeks`, `dayRowTemplate`, `dayCellTemplate`.

## Values

| Attribute                                       | Type    | Default   | Description                            |
| ----------------------------------------------- | ------- | --------- | -------------------------------------- |
| `data-zag-date-picker-value-value`           | Array   | `[]`      | Selected date(s), ISO `YYYY-MM-DD`.    |
| `data-zag-date-picker-min-value`             | String  | `""`      | Earliest selectable date (ISO).        |
| `data-zag-date-picker-max-value`             | String  | `""`      | Latest selectable date (ISO).          |
| `data-zag-date-picker-locale-value`          | String  | `"en-US"` | Locale for formatting.                 |
| `data-zag-date-picker-start-of-week-value`   | Number  | `0`       | First day of week (0 = Sunday).        |
| `data-zag-date-picker-close-on-select-value` | Boolean | `true`    | Close after selecting.                 |
| `data-zag-date-picker-open-value`            | Boolean | `false`   | Open by default.                       |
| `data-zag-date-picker-inline-value`          | Boolean | `false`   | Always-open inline calendar.           |
| `data-zag-date-picker-name-value`            | String  | `""`      | `name` for form submission.            |
| `data-zag-date-picker-disabled-value`        | Boolean | `false`   | Disable the picker.                    |
| `data-zag-date-picker-read-only-value`       | Boolean | `false`   | Read-only.                             |
| `data-zag-date-picker-required-value`        | Boolean | `false`   | Mark required.                         |

## Events

Emits `zag-date-picker:change` (`{ value, dates }`, `value` is
ISO strings) and `zag-date-picker:open-change`.

## Programmatic control

`value` (getter, ISO strings), `setValue(isoStrings)`,
`clear()`, `open()`, `close()`, `isOpen`.
