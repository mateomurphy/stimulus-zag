# Tags Input

Type to add tags, backspace/click to remove. Tags are dynamic, so (like
pagination) you provide a `<template>` and stimulus-zag stamps one out per value.

<Demo src="tags-input" />

<<< ../demos/tags-input.html

## Parts

`root`, `label`, `control`, `input`, `clear-trigger`, `hidden-input`,
`item`, `item-preview`, `item-text`, `item-delete-trigger`, `item-input`.

**Target:** `itemTemplate` (the tag markup to clone per value).

## Values

| Attribute                                    | Type    | Default | Description                           |
| -------------------------------------------- | ------- | ------- | ------------------------------------- |
| `data-zag-tags-input-value-value`            | Array   | `[]`    | Initial tags (JSON).                  |
| `data-zag-tags-input-name-value`             | String  | `""`    | `name` for form submission.           |
| `data-zag-tags-input-max-value`              | Number  | `0`     | Max tags (0 = unlimited).             |
| `data-zag-tags-input-allow-duplicates-value` | Boolean | `false` | Allow duplicate tags.                 |
| `data-zag-tags-input-add-on-paste-value`     | Boolean | `false` | Add tags from pasted, delimited text. |
| `data-zag-tags-input-editable-value`         | Boolean | `true`  | Allow editing a tag (double-click).   |
| `data-zag-tags-input-disabled-value`         | Boolean | `false` | Disable the input.                    |
| `data-zag-tags-input-read-only-value`        | Boolean | `false` | Read-only.                            |
| `data-zag-tags-input-required-value`         | Boolean | `false` | Mark required.                        |

## Events

Emits `zag-tags-input:change` — `detail` is `{ value: string[] }`.

## Programmatic control

`value` (getter), `setValue(string[])`, `add(value)`,
`clear()`.
