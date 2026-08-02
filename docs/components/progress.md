# Progress

A linear or circular progress bar. The value is controlled — drive it from your
app as work completes.

<Demo src="progress" />

<<< ../demos/progress.html

## Parts

`root`, `label`, `value-text`, `track`, `range`, `circle`,
`circle-track`, `circle-range`. (The last three are for a circular bar.)

## Values

| Attribute                                    | Type    | Default        | Description                          |
| -------------------------------------------- | ------- | -------------- | ------------------------------------ |
| `data-zag-progress-value-value`           | Number  | `0`            | Current value (controlled).          |
| `data-zag-progress-min-value`             | Number  | `0`            | Minimum value.                       |
| `data-zag-progress-max-value`             | Number  | `100`          | Maximum value.                       |
| `data-zag-progress-orientation-value`     | String  | `"horizontal"` | `"horizontal"` or `"vertical"`.      |
| `data-zag-progress-indeterminate-value`   | Boolean | `false`        | Show the indeterminate state.        |

## Programmatic control

`value` (getter), `percent` (getter), `set(value)`
(pass `null` for indeterminate).
