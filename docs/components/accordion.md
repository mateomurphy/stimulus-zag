# Accordion

One or more collapsible sections, with roving-focus keyboard navigation.

<Demo src="accordion" />

<<< ../demos/accordion.html

## Parts

`root`, `item`, `item-trigger`, `item-content`, `item-indicator`.

Each section is a `data-part="item"` carrying `data-value`; its `item-trigger`,
`item-content`, and `item-indicator` live inside it and inherit that value.

## Values

| Attribute                              | Type    | Default      | Description                              |
| -------------------------------------- | ------- | ------------ | ---------------------------------------- |
| `data-zag-accordion-multiple-value`    | Boolean | `false`      | Allow multiple sections open at once.    |
| `data-zag-accordion-collapsible-value` | Boolean | `false`      | Allow closing the open section.          |
| `data-zag-accordion-orientation-value` | String  | `"vertical"` | `"vertical"` or `"horizontal"`.          |
| `data-zag-accordion-disabled-value`    | Boolean | `false`      | Disable the whole accordion.             |
| `data-zag-accordion-value-value`       | Array   | `[]`         | Section value(s) open by default (JSON). |

## Events

Emits `zag-accordion:change` — `detail` is `{ value: string[] }` (the currently
expanded values).
