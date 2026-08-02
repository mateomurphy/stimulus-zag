# Rating Group

A star-rating input (with a real hidden input for form submission). Item index
comes from DOM order, so just list `count` items.

<Demo src="rating-group" />

<<< ../demos/rating-group.html

## Parts

`root`, `label`, `control`, `item`, `hidden-input`.

## Values

| Attribute                                    | Type    | Default | Description                              |
| -------------------------------------------- | ------- | ------- | ---------------------------------------- |
| `data-zag-rating-group-value-value`       | Number  | `0`     | Rating selected by default.              |
| `data-zag-rating-group-count-value`       | Number  | `5`     | Number of items.                         |
| `data-zag-rating-group-name-value`        | String  | `""`    | `name` of the hidden input (for forms).  |
| `data-zag-rating-group-allow-half-value`  | Boolean | `false` | Allow half-star ratings.                 |
| `data-zag-rating-group-disabled-value`    | Boolean | `false` | Disable the control.                     |
| `data-zag-rating-group-read-only-value`   | Boolean | `false` | Read-only (display a rating).            |
| `data-zag-rating-group-required-value`    | Boolean | `false` | Mark the field required.                 |

## Events

Emits `zag-rating-group:change` — `detail` is `{ value }`.

## Programmatic control

`value` (getter, `0` when unrated), `setValue(value)`.
