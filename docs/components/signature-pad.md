# Signature Pad

Draw a signature with a pointer and capture it as SVG paths / a data URL.
Strokes are dynamic, so you provide a `<template>` for a path; stimulus-zag
renders one per committed stroke plus the one under the pointer, so ink appears
as you draw. Author the template as a plain `<path>` — it is rebuilt in the SVG
namespace for you (markup inside a `<template>` parses as HTML, and an HTML
`<path>` paints nothing).

<Demo src="signature-pad" />

<<< ../demos/signature-pad.html

## Parts

`root`, `label`, `control`, `segment`, `segment-path`, `guide`,
`clear-trigger`, `hidden-input`.

## Values

| Attribute                                    | Type    | Default | Description                     |
| -------------------------------------------- | ------- | ------- | ------------------------------- |
| `data-zag-signature-pad-paths-value`      | Array   | `[]`    | Initial stroke paths (JSON).    |
| `data-zag-signature-pad-name-value`       | String  | `""`    | `name` for form submission.     |
| `data-zag-signature-pad-disabled-value`   | Boolean | `false` | Disable drawing.                |
| `data-zag-signature-pad-read-only-value`  | Boolean | `false` | Read-only.                      |
| `data-zag-signature-pad-required-value`   | Boolean | `false` | Mark required.                  |

## Events

Emits `zag-signature-pad:draw-end` — `detail` is `{ paths }`. The
hidden input is populated with the signature as a PNG data URL on each stroke.

## Programmatic control

`isEmpty` (getter), `paths` (getter), `clear()`,
`toDataUrl(type?)` (returns a Promise).
