# Zigzag

Headless, accessible UI components for **Rails + Stimulus**, powered by
[Zag.js](https://zagjs.com) finite state machines. Zigzag ships the *behavior*
(keyboard nav, focus management, ARIA, open/close state) as Stimulus
controllers — you bring the markup and style it with Tailwind (or anything
else).

- **Accessible by default** — all the WAI-ARIA details are handled by Zag.js.
- **Headless** — zero opinions about styling. Author plain HTML, add classes.
- **Rails-native DX** — plain `data-controller` / `data-part` attributes, no JSX.
- **Complete** — **37 components** wrapping the full Zag.js catalog.
- **Tiny** — the library itself is a thin adapter; Zag machines are shared deps.

**Components (37):** [Accordion](#accordion--zigzag-accordion) ·
[Angle Slider](#angle-slider--zigzag-angle-slider) ·
[Avatar](#avatar--zigzag-avatar) ·
[Carousel](#carousel--zigzag-carousel) ·
[Checkbox](#checkbox--zigzag-checkbox) ·
[Clipboard](#clipboard--zigzag-clipboard) ·
[Collapsible](#collapsible--zigzag-collapsible) ·
[Color Picker](#color-picker--zigzag-color-picker) ·
[Combobox](#combobox--zigzag-combobox) ·
[Date Picker](#date-picker--zigzag-date-picker) ·
[Dialog](#dialog--zigzag-dialog) ·
[Editable](#editable--zigzag-editable) ·
[File Upload](#file-upload--zigzag-file-upload) ·
[Hover Card](#hover-card--zigzag-hover-card) · [Menu](#menu--zigzag-menu) ·
[Number Input](#number-input--zigzag-number-input) ·
[Pagination](#pagination--zigzag-pagination) ·
[Pin Input](#pin-input--zigzag-pin-input) ·
[Popover](#popover--zigzag-popover) ·
[Progress](#progress--zigzag-progress) ·
[QR Code](#qr-code--zigzag-qr-code) ·
[Radio Group](#radio-group--zigzag-radio-group) ·
[Rating Group](#rating-group--zigzag-rating-group) ·
[Select](#select--zigzag-select) ·
[Signature Pad](#signature-pad--zigzag-signature-pad) ·
[Slider](#slider--zigzag-slider) ·
[Splitter](#splitter--zigzag-splitter) ·
[Switch](#switch--zigzag-switch) · [Tabs](#tabs--zigzag-tabs) ·
[Tags Input](#tags-input--zigzag-tags-input) ·
[Time Picker](#time-picker--zigzag-time-picker) ·
[Timer](#timer--zigzag-timer) ·
[Toast](#toast--zigzag-toast) ·
[Toggle Group](#toggle-group--zigzag-toggle-group) ·
[Tooltip](#tooltip--zigzag-tooltip) ·
[Tour](#tour--zigzag-tour) ·
[Tree View](#tree-view--zigzag-tree-view). More follow the same pattern — see
[Adding a component](#adding-a-component).

## Installation

```bash
npm install zigzag @hotwired/stimulus
# or: yarn add / bun add / pnpm add
```

Zigzag is distributed as an npm package, so it works with any modern Rails JS
setup that bundles JavaScript — `jsbundling-rails` (esbuild/rollup), `vite_rails`,
Webpacker, etc. `@hotwired/stimulus` is a peer dependency.

## Setup

Register the controllers on your Stimulus application:

```js
// app/javascript/controllers/index.js
import { Application } from "@hotwired/stimulus"
import { registerZigzag } from "zigzag"

const application = Application.start()
registerZigzag(application)
```

Prefer to register only what you use (better tree-shaking):

```js
import { MenuController } from "zigzag"
application.register("zigzag-menu", MenuController)
```

## The `data-part` convention

Every component maps its [Zag anatomy](https://zagjs.com) onto your DOM through
`data-part` attributes. You write semantic HTML, tag each element with the part
it plays, and Zigzag wires up the behavior on connect and re-applies it on every
state change:

```html
<div data-controller="zigzag-menu">
  <button data-part="trigger">…</button>
  <div data-part="positioner">
    <div data-part="content">
      <button data-part="item" data-value="edit">Edit</button>
    </div>
  </div>
</div>
```

Collection parts (like menu `item`s) identify themselves with `data-value`.
Mark one disabled with `data-disabled`.

Multi-word parts use the kebab-case name Zag emits — e.g. the accordion's
item trigger is `data-part="item-trigger"`.

## Components

### Accordion — `zigzag-accordion`

One or more collapsible sections, with roving-focus keyboard navigation.

```html
<div data-controller="zigzag-accordion" data-part="root">
  <div data-part="item" data-value="shipping">
    <h3>
      <button data-part="item-trigger"
              class="flex w-full justify-between py-3 data-[state=open]:font-semibold">
        Shipping
        <span data-part="item-indicator" class="data-[state=open]:rotate-180">▾</span>
      </button>
    </h3>
    <div data-part="item-content" class="data-[state=closed]:hidden pb-3">
      Ships in 1–2 business days.
    </div>
  </div>
  <!-- more items … -->
</div>
```

Each section is a `data-part="item"` carrying `data-value`; its `item-trigger`,
`item-content`, and `item-indicator` live inside it and inherit that value.

**Parts:** `root`, `item`, `item-trigger`, `item-content`, `item-indicator`.

**Values (options):**

| Attribute                                 | Type    | Default      | Description                              |
| ----------------------------------------- | ------- | ------------ | ---------------------------------------- |
| `data-zigzag-accordion-multiple-value`    | Boolean | `false`      | Allow multiple sections open at once.    |
| `data-zigzag-accordion-collapsible-value` | Boolean | `false`      | Allow closing the open section.          |
| `data-zigzag-accordion-orientation-value` | String  | `"vertical"` | `"vertical"` or `"horizontal"`.          |
| `data-zigzag-accordion-disabled-value`    | Boolean | `false`      | Disable the whole accordion.             |
| `data-zigzag-accordion-value-value`       | Array   | `[]`         | Section value(s) open by default (JSON). |

**Events:** emits `zigzag-accordion:change` — `detail` is `{ value: string[] }`
(the currently expanded values).

### Angle Slider — `zigzag-angle-slider`

A circular dial for choosing an angle (0–360°), with a hidden input for forms.

```html
<div data-controller="zigzag-angle-slider" data-part="root"
     data-zigzag-angle-slider-value-value="45">
  <label data-part="label">Angle</label>
  <div data-part="control" class="relative h-24 w-24 rounded-full border">
    <div data-part="thumb" class="h-3 w-3 rounded-full bg-indigo-600"></div>
  </div>
  <span data-part="value-text"></span>
  <input data-part="hidden-input" />
</div>
```

**Parts:** `root`, `label`, `control`, `thumb`, `value-text`, `hidden-input`,
`marker-group`, `marker`.

**Values (options):**

| Attribute                                | Type    | Default | Description                 |
| ---------------------------------------- | ------- | ------- | --------------------------- |
| `data-zigzag-angle-slider-value-value`   | Number  | `0`     | Initial angle (degrees).    |
| `data-zigzag-angle-slider-step-value`    | Number  | `1`     | Step increment.             |
| `data-zigzag-angle-slider-name-value`    | String  | `""`    | `name` for form submission. |
| `data-zigzag-angle-slider-disabled-value`| Boolean | `false` | Disable the dial.           |
| `data-zigzag-angle-slider-read-only-value`| Boolean| `false` | Read-only.                  |
| `data-zigzag-angle-slider-invalid-value` | Boolean | `false` | Mark invalid.               |

**Events:** emits `zigzag-angle-slider:change` — `detail` is `{ value }`.

**Programmatic control:** `value` (getter), `setValue(degrees)`.

### Avatar — `zigzag-avatar`

Shows a user image, falling back to initials or an icon while it loads or if it
fails.

```html
<div data-controller="zigzag-avatar" data-part="root" class="relative h-10 w-10">
  <img data-part="image" src="/avatars/ada.jpg" alt="Ada Lovelace"
       class="h-full w-full rounded-full object-cover" />
  <span data-part="fallback"
        class="grid h-full w-full place-items-center rounded-full bg-slate-200">AL</span>
</div>
```

**Parts:** `root`, `image`, `fallback`.

**Events:** emits `zigzag-avatar:status` — `detail` is `{ status }`
(`"loaded"` or `"error"`).

### Carousel — `zigzag-carousel`

A slide gallery with prev/next, indicators, and optional autoplay. Slides are
authored as `item` parts (index from DOM order drives `slideCount`); indicators
are dynamic, so you provide a `<template>` and Zigzag stamps one per page.

```html
<div data-controller="zigzag-carousel" data-part="root">
  <div data-part="control">
    <button data-part="prev-trigger">‹</button>
    <button data-part="next-trigger">›</button>
  </div>
  <div data-part="item-group">
    <div data-part="item"><img src="1.jpg" /></div>
    <div data-part="item"><img src="2.jpg" /></div>
  </div>
  <div data-part="indicator-group" data-zigzag-carousel-target="indicators"></div>
  <template data-zigzag-carousel-target="indicatorTemplate">
    <button data-part="indicator" class="... data-[current]:bg-indigo-600"></button>
  </template>
</div>
```

**Parts:** `root`, `control`, `prev-trigger`, `next-trigger`, `item-group`,
`item`, `indicator-group`, `indicator`, `autoplay-trigger`, `progress-text`.

**Targets:** `indicators`, `indicatorTemplate`.

**Values (options):**

| Attribute                                     | Type    | Default        | Description                     |
| --------------------------------------------- | ------- | -------------- | ------------------------------- |
| `data-zigzag-carousel-page-value`             | Number  | `0`            | Initial page.                   |
| `data-zigzag-carousel-slides-per-page-value`  | Number  | `1`            | Slides shown per page.          |
| `data-zigzag-carousel-orientation-value`      | String  | `"horizontal"` | `"horizontal"` or `"vertical"`. |
| `data-zigzag-carousel-spacing-value`          | String  | `"0px"`        | Gap between slides.             |
| `data-zigzag-carousel-loop-value`             | Boolean | `false`        | Loop past the ends.             |
| `data-zigzag-carousel-allow-mouse-drag-value` | Boolean | `false`        | Drag to scroll with a mouse.    |
| `data-zigzag-carousel-autoplay-value`         | Boolean | `false`        | Auto-advance slides.            |

**Events:** emits `zigzag-carousel:change` — `detail` is `{ page }`.

**Programmatic control:** `page` (getter), `next()`, `previous()`, `scrollTo(page)`.

### Checkbox — `zigzag-checkbox`

A checkbox (with a real hidden input for form submission). Supports an
`"indeterminate"` state.

```html
<label data-controller="zigzag-checkbox" data-part="root"
       data-zigzag-checkbox-name-value="terms">
  <input data-part="hidden-input" />
  <span data-part="control"
        class="grid h-5 w-5 place-items-center rounded border data-[state=checked]:bg-indigo-600">
    <span data-part="indicator" class="text-white data-[state=unchecked]:hidden">✓</span>
  </span>
  <span data-part="label">I agree to the terms</span>
</label>
```

**Parts:** `root`, `control`, `indicator`, `label`, `hidden-input`.

**Values (options):**

| Attribute                              | Type    | Default | Description                              |
| -------------------------------------- | ------- | ------- | ---------------------------------------- |
| `data-zigzag-checkbox-checked-value`   | Boolean | `false` | Checked by default.                      |
| `data-zigzag-checkbox-name-value`      | String  | `""`    | `name` of the hidden input (for forms).  |
| `data-zigzag-checkbox-value-value`     | String  | `"on"`  | Submitted value when checked.            |
| `data-zigzag-checkbox-disabled-value`  | Boolean | `false` | Disable the checkbox.                    |
| `data-zigzag-checkbox-required-value`  | Boolean | `false` | Mark the field required.                 |
| `data-zigzag-checkbox-invalid-value`   | Boolean | `false` | Mark the field invalid.                  |
| `data-zigzag-checkbox-read-only-value` | Boolean | `false` | Read-only.                               |

**Events:** emits `zigzag-checkbox:change` — `detail` is `{ checked }` (which
may be `"indeterminate"`).

**Programmatic control:** `checked` (getter), `check()`, `uncheck()`, `toggle()`.

### Clipboard — `zigzag-clipboard`

A "copy to clipboard" control with a copied indicator.

```html
<div data-controller="zigzag-clipboard" data-part="root"
     data-zigzag-clipboard-value-value="npm install zigzag">
  <label data-part="label">Install</label>
  <div data-part="control" class="flex">
    <input data-part="input" class="..." />
    <button data-part="trigger">
      <span data-part="indicator" class="data-[state=copied]:text-green-600">Copy</span>
    </button>
  </div>
</div>
```

**Parts:** `root`, `label`, `control`, `input`, `trigger`, `indicator`.

**Values (options):**

| Attribute                             | Type   | Default | Description                            |
| ------------------------------------- | ------ | ------- | -------------------------------------- |
| `data-zigzag-clipboard-value-value`   | String | `""`    | The text to copy.                      |
| `data-zigzag-clipboard-timeout-value` | Number | `3000`  | How long the copied state lasts (ms).  |

**Events:** emits `zigzag-clipboard:copy` — `detail` is `{ copied }`.

**Programmatic control:** `copied` (getter), `value` (getter), `setValue(text)`,
`copy()`.

### Collapsible — `zigzag-collapsible`

A single show/hide region (the disclosure primitive behind FAQ rows, "show
more" sections, etc.).

```html
<div data-controller="zigzag-collapsible" data-part="root">
  <button data-part="trigger" class="...">
    Details <span data-part="indicator" class="data-[state=open]:rotate-180">▾</span>
  </button>
  <div data-part="content" class="data-[state=closed]:hidden">…</div>
</div>
```

**Parts:** `root`, `trigger`, `content`, `indicator`.

**Values (options):**

| Attribute                                | Type    | Default | Description        |
| ---------------------------------------- | ------- | ------- | ------------------ |
| `data-zigzag-collapsible-open-value`     | Boolean | `false` | Open by default.   |
| `data-zigzag-collapsible-disabled-value` | Boolean | `false` | Disable toggling.  |

**Events:** emits `zigzag-collapsible:change` — `detail` is `{ open }`.

**Programmatic control:** `open()`, `close()`, `isOpen`.

### Tabs — `zigzag-tabs`

Tabbed panels with arrow-key navigation and automatic or manual activation.

```html
<div data-controller="zigzag-tabs" data-part="root"
     data-zigzag-tabs-value-value="account">
  <div data-part="list" class="flex gap-1 border-b">
    <button data-part="trigger" data-value="account"
            class="px-3 py-2 data-[selected]:border-b-2 data-[selected]:border-indigo-500">Account</button>
    <button data-part="trigger" data-value="billing"
            class="px-3 py-2 data-[selected]:border-b-2 data-[selected]:border-indigo-500">Billing</button>
  </div>
  <div data-part="content" data-value="account" class="py-4">Account settings…</div>
  <div data-part="content" data-value="billing" class="py-4">Billing settings…</div>
</div>
```

**Parts:** `root`, `list`, `trigger`, `content`, `indicator`.

**Values (options):**

| Attribute                              | Type    | Default        | Description                                    |
| -------------------------------------- | ------- | -------------- | ---------------------------------------------- |
| `data-zigzag-tabs-value-value`         | String  | `""`           | The tab selected by default.                   |
| `data-zigzag-tabs-orientation-value`   | String  | `"horizontal"` | `"horizontal"` or `"vertical"`.                |
| `data-zigzag-tabs-activation-mode-value` | String | `"automatic"`  | `"automatic"` (on focus) or `"manual"`.        |
| `data-zigzag-tabs-loop-focus-value`    | Boolean | `true`         | Wrap arrow-key focus at the ends.              |
| `data-zigzag-tabs-deselectable-value`  | Boolean | `false`        | Allow clicking the active tab to deselect it.  |

**Events:** emits `zigzag-tabs:change` — `detail` is `{ value }`.

**Programmatic control:** `value` (getter), `select(value)`.

### Color Picker — `zigzag-color-picker`

A color picker with a saturation/value area, channel sliders, channel inputs,
and swatches. Channel parts read `data-channel` (on the part or a containing
`data-part="channel-slider"`); swatches read `data-value`.

```html
<div data-controller="zigzag-color-picker" data-part="root"
     data-zigzag-color-picker-value-value="#6366f1">
  <button data-part="trigger"><span data-part="value-text"></span></button>
  <div data-part="positioner" class="z-50">
    <div data-part="content" class="rounded-lg border bg-white p-3 shadow-lg data-[state=closed]:hidden">
      <div data-part="area" class="relative h-40 w-full rounded">
        <div data-part="area-background" class="absolute inset-0 rounded"></div>
        <div data-part="area-thumb" class="h-3 w-3 rounded-full ring-2 ring-white"></div>
      </div>
      <div data-part="channel-slider" data-channel="hue" class="relative mt-3 h-3 rounded-full">
        <div data-part="channel-slider-track" class="absolute inset-0 rounded-full"></div>
        <div data-part="channel-slider-thumb" class="h-3 w-3 rounded-full ring-2 ring-white"></div>
      </div>
      <input data-part="channel-input" data-channel="hex" class="mt-3 w-full rounded border px-2 py-1" />
    </div>
  </div>
  <input data-part="hidden-input" />
</div>
```

**Parts:** `root`, `label`, `control`, `trigger`, `value-text`, `positioner`,
`content`, `area`, `area-background`, `area-thumb`, `channel-slider`,
`channel-slider-track`, `channel-slider-thumb`, `channel-input`, `swatch-group`,
`swatch`, `swatch-trigger`, `swatch-indicator`, `eye-dropper-trigger`,
`hidden-input`.

**Values (options):**

| Attribute                                        | Type    | Default     | Description                       |
| ------------------------------------------------ | ------- | ----------- | --------------------------------- |
| `data-zigzag-color-picker-value-value`           | String  | `"#000000"` | Initial color (hex).              |
| `data-zigzag-color-picker-format-value`          | String  | `"rgba"`    | `"rgba"`, `"hsla"`, `"hsba"`.     |
| `data-zigzag-color-picker-name-value`            | String  | `""`        | `name` for form submission.       |
| `data-zigzag-color-picker-open-value`            | Boolean | `false`     | Open by default.                  |
| `data-zigzag-color-picker-inline-value`          | Boolean | `false`     | Always-open inline picker.        |
| `data-zigzag-color-picker-close-on-select-value` | Boolean | `false`     | Close after choosing a swatch.    |
| `data-zigzag-color-picker-disabled-value`        | Boolean | `false`     | Disable the picker.               |
| `data-zigzag-color-picker-read-only-value`       | Boolean | `false`     | Read-only.                        |
| `data-zigzag-color-picker-required-value`        | Boolean | `false`     | Mark required.                    |

**Events:** emits `zigzag-color-picker:change` and `:change-end`
(`{ value, valueAsString }`, `value` is hex) and `:open-change`.

**Programmatic control:** `value` (getter, hex), `valueAsString` (getter),
`setValue(color)`, `open()`, `close()`, `isOpen`.

### Combobox — `zigzag-combobox`

An autocomplete text input with a filtered list. Options are authored as `item`
parts with `data-value`; Zigzag builds the collection from them and filters it
client-side as you type (case-insensitive label match), hiding non-matches.

```html
<div data-controller="zigzag-combobox" data-part="root">
  <label data-part="label">Fruit</label>
  <div data-part="control" class="flex">
    <input data-part="input" class="..." />
    <button data-part="trigger">▾</button>
  </div>
  <div data-part="positioner" class="z-50">
    <ul data-part="content" class="... data-[state=closed]:hidden">
      <li data-part="item" data-value="apple" class="... data-[highlighted]:bg-indigo-500">
        <span data-part="item-text">Apple</span>
      </li>
      <li data-part="item" data-value="banana"><span data-part="item-text">Banana</span></li>
    </ul>
  </div>
</div>
```

**Parts:** `root`, `label`, `control`, `input`, `trigger`, `clear-trigger`,
`positioner`, `content`, `list`, `item`, `item-text`, `item-indicator`.

**Values (options):**

| Attribute                                      | Type    | Default  | Description                                     |
| ---------------------------------------------- | ------- | -------- | ----------------------------------------------- |
| `data-zigzag-combobox-value-value`             | Array   | `[]`     | Selected value(s) by default (JSON).            |
| `data-zigzag-combobox-multiple-value`          | Boolean | `false`  | Allow multiple selections.                      |
| `data-zigzag-combobox-name-value`              | String  | `""`     | `name` for form submission.                     |
| `data-zigzag-combobox-placeholder-value`       | String  | `""`     | Input placeholder.                              |
| `data-zigzag-combobox-input-behavior-value`    | String  | `"none"` | `"none"`, `"autohighlight"`, `"autocomplete"`.  |
| `data-zigzag-combobox-open-on-click-value`     | Boolean | `true`   | Open the list when the input is clicked.        |
| `data-zigzag-combobox-allow-custom-value-value`| Boolean | `false`  | Accept values not in the list.                  |
| `data-zigzag-combobox-loop-focus-value`        | Boolean | `false`  | Wrap keyboard focus.                            |
| `data-zigzag-combobox-disabled-value`          | Boolean | `false`  | Disable the combobox.                           |
| `data-zigzag-combobox-required-value`          | Boolean | `false`  | Mark required.                                  |
| `data-zigzag-combobox-invalid-value`           | Boolean | `false`  | Mark invalid.                                   |
| `data-zigzag-combobox-read-only-value`         | Boolean | `false`  | Read-only.                                      |

**Events:** emits `zigzag-combobox:change` (`{ value, items }`),
`zigzag-combobox:input` (`{ inputValue }`), and `zigzag-combobox:open-change`.

**Programmatic control:** `value` (getter), `inputValue` (getter),
`setValue(string[])`, `setInputValue(text)`, `clear()`, `open()`, `close()`,
`isOpen`.

### Date Picker — `zigzag-date-picker`

A single-date calendar picker. The day grid is dynamic, so you provide
`<template>`s for a weekday header, a week row, and a day cell; Zigzag renders
the month from Zag's calendar model and re-applies today/selected/disabled state.

```html
<div data-controller="zigzag-date-picker" data-part="root">
  <div data-part="control" class="flex">
    <input data-part="input" />
    <button data-part="trigger">📅</button>
  </div>
  <div data-part="positioner" class="z-50">
    <div data-part="content" class="rounded-lg border bg-white p-3 shadow-lg data-[state=closed]:hidden">
      <div data-part="view-control" class="flex items-center justify-between">
        <button data-part="prev-trigger">‹</button>
        <button data-part="view-trigger"><span data-part="range-text"></span></button>
        <button data-part="next-trigger">›</button>
      </div>
      <div data-part="table" class="mt-2">
        <div data-part="table-head"><div data-zigzag-date-picker-target="weekdays" role="row" class="grid grid-cols-7"></div></div>
        <div data-part="table-body" data-zigzag-date-picker-target="weeks"></div>
      </div>
    </div>
  </div>

  <template data-zigzag-date-picker-target="weekdayTemplate"><span role="columnheader" class="text-xs text-slate-400"></span></template>
  <template data-zigzag-date-picker-target="dayRowTemplate"><div data-part="table-row" role="row" class="grid grid-cols-7"></div></template>
  <template data-zigzag-date-picker-target="dayCellTemplate">
    <div data-part="table-cell">
      <button data-part="table-cell-trigger"
              class="h-9 w-9 rounded data-[selected]:bg-indigo-600 data-[selected]:text-white data-[outside-range]:text-slate-300"></button>
    </div>
  </template>
</div>
```

> Uses `div`s with ARIA roles (Zag sets `role="grid"`/`gridcell`) so the grid
> works with any template. A real `<table>` works in browsers too.

**Parts:** `root`, `label`, `control`, `input`, `trigger`, `clear-trigger`,
`positioner`, `content`, `view-control`, `prev-trigger`, `next-trigger`,
`view-trigger`, `range-text`, `table`, `table-head`, `table-body`, `table-row`,
`table-cell`, `table-cell-trigger`.

**Targets:** `weekdays`, `weekdayTemplate`, `weeks`, `dayRowTemplate`, `dayCellTemplate`.

**Values (options):**

| Attribute                                       | Type    | Default   | Description                            |
| ----------------------------------------------- | ------- | --------- | -------------------------------------- |
| `data-zigzag-date-picker-value-value`           | Array   | `[]`      | Selected date(s), ISO `YYYY-MM-DD`.    |
| `data-zigzag-date-picker-min-value`             | String  | `""`      | Earliest selectable date (ISO).        |
| `data-zigzag-date-picker-max-value`             | String  | `""`      | Latest selectable date (ISO).          |
| `data-zigzag-date-picker-locale-value`          | String  | `"en-US"` | Locale for formatting.                 |
| `data-zigzag-date-picker-start-of-week-value`   | Number  | `0`       | First day of week (0 = Sunday).        |
| `data-zigzag-date-picker-close-on-select-value` | Boolean | `true`    | Close after selecting.                 |
| `data-zigzag-date-picker-open-value`            | Boolean | `false`   | Open by default.                       |
| `data-zigzag-date-picker-inline-value`          | Boolean | `false`   | Always-open inline calendar.           |
| `data-zigzag-date-picker-name-value`            | String  | `""`      | `name` for form submission.            |
| `data-zigzag-date-picker-disabled-value`        | Boolean | `false`   | Disable the picker.                    |
| `data-zigzag-date-picker-read-only-value`       | Boolean | `false`   | Read-only.                             |
| `data-zigzag-date-picker-required-value`        | Boolean | `false`   | Mark required.                         |

**Events:** emits `zigzag-date-picker:change` (`{ value, dates }`, `value` is
ISO strings) and `zigzag-date-picker:open-change`.

**Programmatic control:** `value` (getter, ISO strings), `setValue(isoStrings)`,
`clear()`, `open()`, `close()`, `isOpen`.

### Dialog — `zigzag-dialog`

A modal dialog. Zag handles the focus trap, scroll lock, and dismissal
(escape / click-outside).

```html
<div data-controller="zigzag-dialog">
  <button data-part="trigger" class="...">Delete account</button>

  <div data-part="backdrop" class="fixed inset-0 bg-black/50 data-[state=closed]:hidden"></div>
  <div data-part="positioner" class="fixed inset-0 grid place-items-center p-4">
    <div data-part="content"
         class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl data-[state=closed]:hidden">
      <h2 data-part="title" class="text-lg font-semibold">Are you sure?</h2>
      <p data-part="description" class="mt-2 text-sm text-slate-600">This can't be undone.</p>
      <div class="mt-6 flex justify-end gap-2">
        <button data-part="close-trigger" class="...">Cancel</button>
        <button class="...">Delete</button>
      </div>
    </div>
  </div>
</div>
```

**Parts:** `trigger`, `backdrop`, `positioner`, `content`, `title`,
`description`, `close-trigger`.

**Values (options):**

| Attribute                                          | Type    | Default    | Description                                 |
| -------------------------------------------------- | ------- | ---------- | ------------------------------------------- |
| `data-zigzag-dialog-open-value`                    | Boolean | `false`    | Open by default.                            |
| `data-zigzag-dialog-role-value`                    | String  | `"dialog"` | `"dialog"` or `"alertdialog"`.              |
| `data-zigzag-dialog-modal-value`                   | Boolean | `true`     | Trap focus and mark the rest inert.         |
| `data-zigzag-dialog-close-on-escape-value`         | Boolean | `true`     | Close on the Escape key.                    |
| `data-zigzag-dialog-close-on-interact-outside-value` | Boolean | `true`   | Close when clicking outside the content.    |
| `data-zigzag-dialog-prevent-scroll-value`          | Boolean | `true`     | Lock body scroll while open.                |
| `data-zigzag-dialog-trap-focus-value`              | Boolean | `true`     | Keep focus within the dialog.               |

**Events:** emits `zigzag-dialog:change` — `detail` is `{ open }`.

**Programmatic control:** `open()`, `close()`, `isOpen`.

### Number Input — `zigzag-number-input`

A number field with increment/decrement steppers, clamping, and keyboard/scroll
support.

```html
<div data-controller="zigzag-number-input" data-part="root"
     data-zigzag-number-input-min-value="0"
     data-zigzag-number-input-max-value="10">
  <label data-part="label">Quantity</label>
  <div data-part="control" class="inline-flex items-center rounded border">
    <button data-part="decrement-trigger" class="px-3">−</button>
    <input data-part="input" class="w-16 border-x text-center" />
    <button data-part="increment-trigger" class="px-3">+</button>
  </div>
</div>
```

**Parts:** `root`, `label`, `control`, `input`, `value-text`,
`increment-trigger`, `decrement-trigger`, `scrubber`.

**Values (options):**

| Attribute                                          | Type    | Default | Description                         |
| -------------------------------------------------- | ------- | ------- | ----------------------------------- |
| `data-zigzag-number-input-value-value`             | Number  | `0`     | Initial value.                      |
| `data-zigzag-number-input-min-value`               | Number  | (−∞)    | Minimum value.                      |
| `data-zigzag-number-input-max-value`               | Number  | (+∞)    | Maximum value.                      |
| `data-zigzag-number-input-step-value`              | Number  | `1`     | Step increment.                     |
| `data-zigzag-number-input-name-value`              | String  | `""`    | `name` for form submission.         |
| `data-zigzag-number-input-allow-mouse-wheel-value` | Boolean | `false` | Change value on scroll.             |
| `data-zigzag-number-input-clamp-value-on-blur-value` | Boolean | `true` | Clamp to min/max on blur.           |
| `data-zigzag-number-input-disabled-value`          | Boolean | `false` | Disable the input.                  |
| `data-zigzag-number-input-required-value`          | Boolean | `false` | Mark the field required.            |
| `data-zigzag-number-input-invalid-value`           | Boolean | `false` | Mark the field invalid.             |
| `data-zigzag-number-input-read-only-value`         | Boolean | `false` | Read-only.                          |

**Events:** emits `zigzag-number-input:change` — `detail` is `{ value, valueAsNumber }`.

**Programmatic control:** `value` (getter), `valueAsString` (getter),
`setValue(n)`, `increment()`, `decrement()`.

### Pagination — `zigzag-pagination`

Page navigation. Unlike the other components, the page buttons are **dynamic** —
Zag decides which page numbers and ellipses to show. You provide `<template>`s
and Zigzag stamps them into the list as the page changes.

```html
<nav data-controller="zigzag-pagination" data-part="root"
     data-zigzag-pagination-count-value="200"
     data-zigzag-pagination-page-size-value="20">
  <button data-part="prev-trigger" class="...">Prev</button>
  <ul data-zigzag-pagination-target="list" class="flex gap-1">
    <template data-zigzag-pagination-target="pageTemplate">
      <li><button data-part="item"
                  class="... data-[selected]:bg-indigo-600 data-[selected]:text-white"></button></li>
    </template>
    <template data-zigzag-pagination-target="ellipsisTemplate">
      <li><span data-part="ellipsis" class="px-2">…</span></li>
    </template>
  </ul>
  <button data-part="next-trigger" class="...">Next</button>
</nav>
```

**Parts:** `root`, `prev-trigger`, `next-trigger`, `first-trigger`,
`last-trigger`, `item`, `ellipsis`.

**Targets:** `list` (where items render), `pageTemplate`, `ellipsisTemplate`.

**Values (options):**

| Attribute                                     | Type   | Default | Description                          |
| --------------------------------------------- | ------ | ------- | ------------------------------------ |
| `data-zigzag-pagination-count-value`          | Number | `0`     | Total number of items.               |
| `data-zigzag-pagination-page-size-value`      | Number | `10`    | Items per page.                      |
| `data-zigzag-pagination-page-value`           | Number | `1`     | Current page (also drives updates).  |
| `data-zigzag-pagination-sibling-count-value`  | Number | `1`     | Page buttons shown around the current.|

**Events:** emits `zigzag-pagination:change` — `detail` is `{ page, pageSize }`.

**Programmatic control:** `page` (getter), `totalPages` (getter), `setPage(page)`,
`next()`, `previous()`.

### Pin Input — `zigzag-pin-input`

A row of single-character fields for PINs / one-time codes. The field count is
taken from the number of `input` parts you render.

```html
<div data-controller="zigzag-pin-input" data-part="root"
     data-zigzag-pin-input-otp-value="true">
  <label data-part="label">Verification code</label>
  <div data-part="control" class="flex gap-2">
    <input data-part="input" class="h-12 w-10 rounded border text-center" />
    <input data-part="input" class="h-12 w-10 rounded border text-center" />
    <input data-part="input" class="h-12 w-10 rounded border text-center" />
    <input data-part="input" class="h-12 w-10 rounded border text-center" />
  </div>
  <input data-part="hidden-input" />
</div>
```

**Parts:** `root`, `label`, `control`, `input`, `hidden-input`.

**Values (options):**

| Attribute                                       | Type    | Default     | Description                              |
| ----------------------------------------------- | ------- | ----------- | ---------------------------------------- |
| `data-zigzag-pin-input-value-value`             | Array   | `[]`        | Initial characters (JSON).               |
| `data-zigzag-pin-input-count-value`             | Number  | (from DOM)  | Field count; defaults to the # of inputs.|
| `data-zigzag-pin-input-type-value`              | String  | `"numeric"` | `"numeric"`, `"alphanumeric"`, `"alphabetic"`. |
| `data-zigzag-pin-input-otp-value`               | Boolean | `false`     | Set `autocomplete="one-time-code"`.      |
| `data-zigzag-pin-input-mask-value`              | Boolean | `false`     | Mask entered characters (password style).|
| `data-zigzag-pin-input-placeholder-value`       | String  | `"○"`       | Placeholder character.                   |
| `data-zigzag-pin-input-name-value`              | String  | `""`        | `name` of the hidden input (for forms).  |
| `data-zigzag-pin-input-blur-on-complete-value`  | Boolean | `false`     | Blur the last field when complete.       |
| `data-zigzag-pin-input-select-on-focus-value`   | Boolean | `false`     | Select the field's content on focus.     |
| `data-zigzag-pin-input-disabled-value`          | Boolean | `false`     | Disable the input.                       |
| `data-zigzag-pin-input-required-value`          | Boolean | `false`     | Mark the field required.                 |
| `data-zigzag-pin-input-invalid-value`           | Boolean | `false`     | Mark the field invalid.                  |
| `data-zigzag-pin-input-read-only-value`         | Boolean | `false`     | Read-only.                               |

**Events:** emits `zigzag-pin-input:change` (`{ value, valueAsString }`) on each
keystroke and `zigzag-pin-input:complete` (same detail) when all fields are filled.

**Programmatic control:** `value` (getter), `setValue(value)`, `clear()`, `focus()`.

### Popover — `zigzag-popover`

A positioned, dismissable overlay anchored to a trigger — for rich content
that a tooltip can't hold.

```html
<div data-controller="zigzag-popover">
  <button data-part="trigger" class="...">Details</button>
  <div data-part="positioner" class="z-50">
    <div data-part="content" class="rounded-lg border bg-white p-4 shadow-lg data-[state=closed]:hidden">
      <h3 data-part="title" class="font-semibold">Shipping</h3>
      <p data-part="description" class="mt-1 text-sm text-slate-600">Ships in 1–2 days.</p>
      <button data-part="close-trigger" class="...">×</button>
    </div>
  </div>
</div>
```

**Parts:** `trigger`, `indicator`, `anchor`, `positioner`, `arrow`,
`arrow-tip`, `content`, `title`, `description`, `close-trigger`.

**Values (options):**

| Attribute                                           | Type    | Default    | Description                              |
| --------------------------------------------------- | ------- | ---------- | ---------------------------------------- |
| `data-zigzag-popover-open-value`                    | Boolean | `false`    | Open by default.                         |
| `data-zigzag-popover-modal-value`                   | Boolean | `false`    | Trap focus and block outside interaction.|
| `data-zigzag-popover-placement-value`               | String  | `"bottom"` | Popper placement.                        |
| `data-zigzag-popover-gutter-value`                  | Number  | `8`        | Gap (px) between trigger and content.    |
| `data-zigzag-popover-auto-focus-value`              | Boolean | `true`     | Focus the content when it opens.         |
| `data-zigzag-popover-close-on-escape-value`         | Boolean | `true`     | Close on Escape.                         |
| `data-zigzag-popover-close-on-interact-outside-value` | Boolean | `true`   | Close on outside click.                  |

**Events:** emits `zigzag-popover:change` — `detail` is `{ open }`.

**Programmatic control:** `open()`, `close()`, `isOpen`.

### Progress — `zigzag-progress`

A linear or circular progress bar. The value is controlled — drive it from your
app as work completes.

```html
<div data-controller="zigzag-progress" data-part="root"
     data-zigzag-progress-value-value="40">
  <span data-part="label">Uploading…</span>
  <span data-part="value-text"></span>
  <div data-part="track" class="h-2 overflow-hidden rounded bg-slate-200">
    <div data-part="range" class="h-full bg-indigo-600 transition-all"></div>
  </div>
</div>
```

**Parts:** `root`, `label`, `value-text`, `track`, `range`, `circle`,
`circle-track`, `circle-range`. (The last three are for a circular bar.)

**Values (options):**

| Attribute                                    | Type    | Default        | Description                          |
| -------------------------------------------- | ------- | -------------- | ------------------------------------ |
| `data-zigzag-progress-value-value`           | Number  | `0`            | Current value (controlled).          |
| `data-zigzag-progress-min-value`             | Number  | `0`            | Minimum value.                       |
| `data-zigzag-progress-max-value`             | Number  | `100`          | Maximum value.                       |
| `data-zigzag-progress-orientation-value`     | String  | `"horizontal"` | `"horizontal"` or `"vertical"`.      |
| `data-zigzag-progress-indeterminate-value`   | Boolean | `false`        | Show the indeterminate state.        |

**Programmatic control:** `value` (getter), `percent` (getter), `set(value)`
(pass `null` for indeterminate).

### QR Code — `zigzag-qr-code`

Renders a QR code as SVG for any value.

```html
<div data-controller="zigzag-qr-code" data-part="root"
     data-zigzag-qr-code-value-value="https://example.com" class="h-32 w-32">
  <svg data-part="frame" class="h-full w-full"><path data-part="pattern" /></svg>
  <div data-part="overlay"><img src="/logo.png" class="h-8 w-8" /></div>
</div>
```

**Parts:** `root`, `frame`, `pattern`, `overlay`, `download-trigger`.

**Values (options):**

| Attribute                             | Type   | Default | Description                 |
| ------------------------------------- | ------ | ------- | --------------------------- |
| `data-zigzag-qr-code-value-value`     | String | `""`    | The value to encode.        |
| `data-zigzag-qr-code-pixel-size-value`| Number | `10`    | Size of each QR module.     |

**Events:** emits `zigzag-qr-code:change` — `detail` is `{ value }`.

**Programmatic control:** `value` (getter), `setValue(value)`.

### Radio Group — `zigzag-radio-group`

A group of radio buttons. Each item includes a real hidden `<input type="radio">`
so the group submits with a Rails form.

```html
<div data-controller="zigzag-radio-group" data-part="root"
     data-zigzag-radio-group-name-value="plan">
  <span data-part="label">Plan</span>
  <label data-part="item" data-value="basic" class="flex items-center gap-2">
    <input data-part="item-hidden-input" />
    <span data-part="item-control"
          class="grid h-4 w-4 place-items-center rounded-full border data-[state=checked]:border-indigo-600"></span>
    <span data-part="item-text">Basic</span>
  </label>
  <!-- more items … -->
</div>
```

**Parts:** `root`, `label`, `indicator`, `item`, `item-text`, `item-control`,
`item-hidden-input`. Each `item` carries a `data-value`.

**Values (options):**

| Attribute                                    | Type    | Default      | Description                              |
| -------------------------------------------- | ------- | ------------ | ---------------------------------------- |
| `data-zigzag-radio-group-value-value`        | String  | `""`         | Item selected by default.                |
| `data-zigzag-radio-group-name-value`         | String  | `""`         | `name` of the radio inputs (for forms).  |
| `data-zigzag-radio-group-orientation-value`  | String  | `"vertical"` | `"vertical"` or `"horizontal"`.          |
| `data-zigzag-radio-group-disabled-value`     | Boolean | `false`      | Disable the group.                       |
| `data-zigzag-radio-group-required-value`     | Boolean | `false`      | Mark the field required.                 |
| `data-zigzag-radio-group-invalid-value`      | Boolean | `false`      | Mark the field invalid.                  |
| `data-zigzag-radio-group-read-only-value`    | Boolean | `false`      | Read-only.                               |

**Events:** emits `zigzag-radio-group:change` — `detail` is `{ value }`.

**Programmatic control:** `value` (getter), `select(value)`.

### Rating Group — `zigzag-rating-group`

A star-rating input (with a real hidden input for form submission). Item index
comes from DOM order, so just list `count` items.

```html
<div data-controller="zigzag-rating-group" data-part="root"
     data-zigzag-rating-group-name-value="rating">
  <span data-part="label">Rate us</span>
  <div data-part="control">
    <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
    <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
    <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
    <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
    <span data-part="item" class="... data-[highlighted]:text-yellow-400">★</span>
  </div>
  <input data-part="hidden-input" />
</div>
```

**Parts:** `root`, `label`, `control`, `item`, `hidden-input`.

**Values (options):**

| Attribute                                    | Type    | Default | Description                              |
| -------------------------------------------- | ------- | ------- | ---------------------------------------- |
| `data-zigzag-rating-group-value-value`       | Number  | `0`     | Rating selected by default.              |
| `data-zigzag-rating-group-count-value`       | Number  | `5`     | Number of items.                         |
| `data-zigzag-rating-group-name-value`        | String  | `""`    | `name` of the hidden input (for forms).  |
| `data-zigzag-rating-group-allow-half-value`  | Boolean | `false` | Allow half-star ratings.                 |
| `data-zigzag-rating-group-disabled-value`    | Boolean | `false` | Disable the control.                     |
| `data-zigzag-rating-group-read-only-value`   | Boolean | `false` | Read-only (display a rating).            |
| `data-zigzag-rating-group-required-value`    | Boolean | `false` | Mark the field required.                 |

**Events:** emits `zigzag-rating-group:change` — `detail` is `{ value }`.

**Programmatic control:** `value` (getter, `0` when unrated), `setValue(value)`.

### Select — `zigzag-select`

A custom, accessible dropdown select backed by a real hidden `<select>` for form
submission. Options are authored as `item` parts carrying `data-value`; Zigzag
builds the Zag collection from them and stamps matching `<option>`s into the
hidden select.

```html
<div data-controller="zigzag-select" data-part="root"
     data-zigzag-select-name-value="fruit">
  <label data-part="label">Fruit</label>
  <button data-part="trigger" class="...">
    <span data-part="value-text">Pick one</span>
    <span data-part="indicator">▾</span>
  </button>
  <div data-part="positioner" class="z-50">
    <ul data-part="content" class="... data-[state=closed]:hidden">
      <li data-part="item" data-value="apple" class="... data-[highlighted]:bg-indigo-500">
        <span data-part="item-text">Apple</span>
        <span data-part="item-indicator">✓</span>
      </li>
      <li data-part="item" data-value="banana"><span data-part="item-text">Banana</span></li>
    </ul>
  </div>
  <select data-part="hidden-select"></select>
</div>
```

**Parts:** `root`, `label`, `control`, `trigger`, `value-text`, `indicator`,
`clear-trigger`, `positioner`, `content`, `list`, `item`, `item-text`,
`item-indicator`, `hidden-select`.

**Values (options):**

| Attribute                                  | Type    | Default          | Description                          |
| ------------------------------------------ | ------- | ---------------- | ------------------------------------ |
| `data-zigzag-select-value-value`           | Array   | `[]`             | Selected value(s) by default (JSON). |
| `data-zigzag-select-multiple-value`        | Boolean | `false`          | Allow selecting multiple items.      |
| `data-zigzag-select-name-value`            | String  | `""`             | `name` of the hidden select.         |
| `data-zigzag-select-placement-value`       | String  | `"bottom-start"` | Popper placement.                    |
| `data-zigzag-select-close-on-select-value` | Boolean | `true`           | Close after choosing (single).       |
| `data-zigzag-select-loop-focus-value`      | Boolean | `false`          | Wrap keyboard focus.                 |
| `data-zigzag-select-disabled-value`        | Boolean | `false`          | Disable the select.                  |
| `data-zigzag-select-required-value`        | Boolean | `false`          | Mark the field required.             |
| `data-zigzag-select-invalid-value`         | Boolean | `false`          | Mark the field invalid.              |
| `data-zigzag-select-read-only-value`       | Boolean | `false`          | Read-only.                           |

**Events:** emits `zigzag-select:change` (`{ value, items }`) and
`zigzag-select:open-change` (`{ open }`).

**Programmatic control:** `value` (getter), `valueAsString` (getter),
`setValue(string[])`, `clear()`, `open()`, `close()`, `isOpen`.

### Signature Pad — `zigzag-signature-pad`

Draw a signature with a pointer and capture it as SVG paths / a data URL.
Committed strokes are dynamic, so you provide an `<template>` for a path.

```html
<div data-controller="zigzag-signature-pad" data-part="root">
  <label data-part="label">Signature</label>
  <div data-part="control" class="relative h-40 rounded border">
    <svg data-part="segment" class="h-full w-full"></svg>
    <div data-part="guide"></div>
  </div>
  <button data-part="clear-trigger">Clear</button>
  <input data-part="hidden-input" />
  <template data-zigzag-signature-pad-target="pathTemplate">
    <path data-part="segment-path" fill="none" stroke="currentColor" stroke-width="2" />
  </template>
</div>
```

**Parts:** `root`, `label`, `control`, `segment`, `segment-path`, `guide`,
`clear-trigger`, `hidden-input`.

**Values (options):**

| Attribute                                    | Type    | Default | Description                     |
| -------------------------------------------- | ------- | ------- | ------------------------------- |
| `data-zigzag-signature-pad-paths-value`      | Array   | `[]`    | Initial stroke paths (JSON).    |
| `data-zigzag-signature-pad-name-value`       | String  | `""`    | `name` for form submission.     |
| `data-zigzag-signature-pad-disabled-value`   | Boolean | `false` | Disable drawing.                |
| `data-zigzag-signature-pad-read-only-value`  | Boolean | `false` | Read-only.                      |
| `data-zigzag-signature-pad-required-value`   | Boolean | `false` | Mark required.                  |

**Events:** emits `zigzag-signature-pad:draw-end` — `detail` is `{ paths }`. The
hidden input is populated with the signature as a PNG data URL on each stroke.

**Programmatic control:** `isEmpty` (getter), `paths` (getter), `clear()`,
`toDataUrl(type?)` (returns a Promise).

### Slider — `zigzag-slider`

A single- or multi-thumb (range) slider.

```html
<div data-controller="zigzag-slider" data-part="root"
     data-zigzag-slider-value-value="[40]">
  <label data-part="label">Volume</label>
  <div data-part="control" class="relative flex items-center">
    <div data-part="track" class="h-1 w-full rounded bg-slate-200">
      <div data-part="range" class="h-full rounded bg-indigo-600"></div>
    </div>
    <div data-part="thumb" class="h-4 w-4 rounded-full bg-white shadow ring-1 ring-slate-300">
      <input data-part="hidden-input" />
    </div>
  </div>
</div>
```

For a range, render one `thumb` (each with its own `hidden-input`) per value;
thumb order maps to value order.

**Parts:** `root`, `label`, `control`, `track`, `range`, `thumb`,
`hidden-input`, `value-text`, `marker-group`, `marker`.

**Values (options):**

| Attribute                               | Type    | Default        | Description                     |
| --------------------------------------- | ------- | -------------- | ------------------------------- |
| `data-zigzag-slider-value-value`        | Array   | `[0]`          | Thumb value(s) (JSON).          |
| `data-zigzag-slider-min-value`          | Number  | `0`            | Minimum value.                  |
| `data-zigzag-slider-max-value`          | Number  | `100`          | Maximum value.                  |
| `data-zigzag-slider-step-value`         | Number  | `1`            | Step increment.                 |
| `data-zigzag-slider-orientation-value`  | String  | `"horizontal"` | `"horizontal"` or `"vertical"`. |
| `data-zigzag-slider-name-value`         | String  | `""`           | `name` for form submission.     |
| `data-zigzag-slider-disabled-value`     | Boolean | `false`        | Disable the slider.             |
| `data-zigzag-slider-read-only-value`    | Boolean | `false`        | Read-only.                      |

**Events:** emits `zigzag-slider:change` (`{ value: number[] }`) while dragging
and `zigzag-slider:change-end` when dragging stops.

**Programmatic control:** `value` (getter), `setValue(number[])`.

### Splitter — `zigzag-splitter`

Resizable split panels. Panels carry `data-panel-id`; resize triggers carry
`data-id` naming the two adjacent panels (`"a:b"`). The `panels` config is
derived from the DOM.

```html
<div data-controller="zigzag-splitter" data-part="root"
     data-zigzag-splitter-size-value="[50,50]" class="flex h-64">
  <div data-part="panel" data-panel-id="a">A</div>
  <div data-part="resize-trigger" data-id="a:b" class="w-1 cursor-col-resize bg-slate-200"></div>
  <div data-part="panel" data-panel-id="b">B</div>
</div>
```

**Parts:** `root`, `panel`, `resize-trigger`, `resize-trigger-indicator`.

**Values (options):**

| Attribute                                | Type   | Default        | Description                     |
| ---------------------------------------- | ------ | -------------- | ------------------------------- |
| `data-zigzag-splitter-size-value`        | Array  | `[]`           | Initial panel sizes (%) (JSON). |
| `data-zigzag-splitter-orientation-value` | String | `"horizontal"` | `"horizontal"` or `"vertical"`. |

**Events:** emits `zigzag-splitter:resize` — `detail` is `{ size }`.

**Programmatic control:** `sizes` (getter), `setSizes(number[])`.

### Switch — `zigzag-switch`

A toggle switch that includes a real hidden `<input type="checkbox">`, so it
submits with a Rails form like any other field.

```html
<label data-controller="zigzag-switch" data-part="root"
       data-zigzag-switch-name-value="notifications">
  <input data-part="hidden-input" />
  <span data-part="control"
        class="relative h-6 w-11 rounded-full bg-slate-200 data-[state=checked]:bg-indigo-600">
    <span data-part="thumb"
          class="block h-5 w-5 rounded-full bg-white transition data-[state=checked]:translate-x-5"></span>
  </span>
  <span data-part="label">Email notifications</span>
</label>
```

**Parts:** `root`, `control`, `thumb`, `label`, `hidden-input`.

**Values (options):**

| Attribute                            | Type    | Default | Description                              |
| ------------------------------------ | ------- | ------- | ---------------------------------------- |
| `data-zigzag-switch-checked-value`   | Boolean | `false` | Checked by default.                      |
| `data-zigzag-switch-name-value`      | String  | `""`    | `name` of the hidden input (for forms).  |
| `data-zigzag-switch-value-value`     | String  | `"on"`  | Submitted value when checked.            |
| `data-zigzag-switch-disabled-value`  | Boolean | `false` | Disable the switch.                      |
| `data-zigzag-switch-required-value`  | Boolean | `false` | Mark the field required.                 |
| `data-zigzag-switch-invalid-value`   | Boolean | `false` | Mark the field invalid.                  |
| `data-zigzag-switch-read-only-value` | Boolean | `false` | Read-only.                               |

**Events:** emits `zigzag-switch:change` — `detail` is `{ checked }`.

**Programmatic control:** `checked` (getter), `check()`, `uncheck()`, `toggle()`.

### Editable — `zigzag-editable`

Inline-editable text: a preview that becomes an input on activation, with
submit/cancel.

```html
<div data-controller="zigzag-editable" data-part="root"
     data-zigzag-editable-value-value="Ada Lovelace">
  <div data-part="area">
    <span data-part="preview"></span>
    <input data-part="input" />
  </div>
  <div data-part="control">
    <button data-part="edit-trigger">Edit</button>
    <button data-part="submit-trigger">Save</button>
    <button data-part="cancel-trigger">Cancel</button>
  </div>
</div>
```

**Parts:** `root`, `label`, `area`, `preview`, `input`, `control`,
`edit-trigger`, `submit-trigger`, `cancel-trigger`.

**Values (options):**

| Attribute                                     | Type    | Default   | Description                                   |
| --------------------------------------------- | ------- | --------- | --------------------------------------------- |
| `data-zigzag-editable-value-value`            | String  | `""`      | Initial value.                                |
| `data-zigzag-editable-placeholder-value`      | String  | `""`      | Placeholder when empty.                       |
| `data-zigzag-editable-activation-mode-value`  | String  | `"click"` | `"focus"`, `"dblclick"`, `"click"`, `"none"`. |
| `data-zigzag-editable-submit-mode-value`      | String  | `"both"`  | `"enter"`, `"blur"`, `"both"`, `"none"`.      |
| `data-zigzag-editable-select-on-focus-value`  | Boolean | `true`    | Select text when editing starts.              |
| `data-zigzag-editable-max-length-value`       | Number  | `0`       | Max characters (0 = unlimited).               |
| `data-zigzag-editable-name-value`             | String  | `""`      | `name` for form submission.                   |
| `data-zigzag-editable-disabled-value`         | Boolean | `false`   | Disable editing.                              |
| `data-zigzag-editable-read-only-value`        | Boolean | `false`   | Read-only.                                    |
| `data-zigzag-editable-required-value`         | Boolean | `false`   | Mark required.                                |

**Events:** emits `zigzag-editable:change` (while editing) and
`zigzag-editable:commit` (on commit) — both `{ value }`.

**Programmatic control:** `value` (getter), `editing` (getter), `setValue(v)`,
`edit()`, `submit()`, `cancel()`.

### File Upload — `zigzag-file-upload`

Drag-and-drop file upload. The accepted-file list is dynamic, so you provide an
`<template>` for one item and Zigzag stamps one out per file.

```html
<div data-controller="zigzag-file-upload" data-part="root"
     data-zigzag-file-upload-max-files-value="5"
     data-zigzag-file-upload-accept-value="image/*">
  <div data-part="dropzone">Drop files here</div>
  <button data-part="trigger">Choose files</button>
  <input data-part="hidden-input" />
  <ul data-part="item-group"></ul>
  <template data-zigzag-file-upload-target="itemTemplate">
    <li data-part="item">
      <span data-part="item-name"></span>
      <span data-part="item-size-text"></span>
      <button data-part="item-delete-trigger">×</button>
    </li>
  </template>
</div>
```

**Parts:** `root`, `label`, `dropzone`, `trigger`, `clear-trigger`,
`hidden-input`, `item-group`, `item`, `item-name`, `item-size-text`,
`item-preview`, `item-delete-trigger`.

**Values (options):**

| Attribute                                      | Type    | Default | Description                        |
| ---------------------------------------------- | ------- | ------- | ---------------------------------- |
| `data-zigzag-file-upload-accept-value`         | String  | `""`    | Accepted MIME types / extensions.  |
| `data-zigzag-file-upload-max-files-value`      | Number  | `1`     | Maximum number of files.           |
| `data-zigzag-file-upload-max-file-size-value`  | Number  | `0`     | Max file size in bytes (0 = none). |
| `data-zigzag-file-upload-directory-value`      | Boolean | `false` | Allow directory selection.         |
| `data-zigzag-file-upload-name-value`           | String  | `""`    | `name` for form submission.        |
| `data-zigzag-file-upload-disabled-value`       | Boolean | `false` | Disable uploads.                   |
| `data-zigzag-file-upload-required-value`       | Boolean | `false` | Mark required.                     |

**Events:** emits `zigzag-file-upload:change` (`{ acceptedFiles, rejectedFiles }`)
and `:reject`.

**Programmatic control:** `files` (getter), `setFiles(File[])`, `clear()`, `open()`.

### Hover Card — `zigzag-hover-card`

A rich preview that opens on hover/focus of the trigger (e.g. profile
hovercards), with open/close delays.

```html
<span data-controller="zigzag-hover-card" class="relative inline-block">
  <a data-part="trigger" href="/users/ada">@ada</a>
  <div data-part="positioner" class="z-50">
    <div data-part="content" class="rounded-lg border bg-white p-4 shadow-lg data-[state=closed]:hidden">
      …profile preview…
    </div>
  </div>
</span>
```

**Parts:** `trigger`, `positioner`, `arrow`, `arrow-tip`, `content`.

**Values (options):**

| Attribute                                  | Type   | Default    | Description                           |
| ------------------------------------------ | ------ | ---------- | ------------------------------------- |
| `data-zigzag-hover-card-open-value`        | Boolean| `false`    | Open by default.                      |
| `data-zigzag-hover-card-open-delay-value`  | Number | `700`      | Delay (ms) before opening.            |
| `data-zigzag-hover-card-close-delay-value` | Number | `300`      | Delay (ms) before closing.            |
| `data-zigzag-hover-card-placement-value`   | String | `"bottom"` | Popper placement.                     |
| `data-zigzag-hover-card-gutter-value`      | Number | `8`        | Gap (px) between trigger and content. |

**Events:** emits `zigzag-hover-card:change` — `detail` is `{ open }`.

**Programmatic control:** `open()`, `close()`, `isOpen`.

### Menu — `zigzag-menu`

A dropdown menu with full keyboard support, typeahead, and positioning.

```html
<div data-controller="zigzag-menu"
     data-zigzag-menu-placement-value="bottom-start"
     class="relative inline-block">
  <button data-part="trigger" class="… data-[state=open]:bg-slate-100">
    Actions
    <span data-part="indicator" class="data-[state=open]:rotate-180">▾</span>
  </button>

  <div data-part="positioner" class="z-50">
    <div data-part="content"
         class="rounded-lg border bg-white p-1 shadow-lg data-[state=closed]:hidden">
      <button data-part="item" data-value="edit"
              class="data-[highlighted]:bg-indigo-500 data-[highlighted]:text-white">Edit</button>
      <button data-part="item" data-value="duplicate">Duplicate</button>
      <hr data-part="separator" class="my-1 border-slate-200" />
      <button data-part="item" data-value="delete" data-disabled
              class="data-[disabled]:opacity-40">Delete</button>
    </div>
  </div>
</div>
```

**Parts:** `trigger`, `indicator`, `positioner`, `content`, `item`, `separator`,
`arrow`, `arrowTip`.

**Values (options):**

| Attribute                              | Type    | Default          | Description                              |
| -------------------------------------- | ------- | ---------------- | ---------------------------------------- |
| `data-zigzag-menu-placement-value`     | String  | `"bottom-start"` | Popper placement of the content.         |
| `data-zigzag-menu-gutter-value`        | Number  | `8`              | Gap (px) between trigger and content.    |
| `data-zigzag-menu-close-on-select-value` | Boolean | `true`         | Close the menu after choosing an item.   |
| `data-zigzag-menu-loop-focus-value`    | Boolean | `false`          | Wrap keyboard focus at the ends.         |

**Events:** emits `zigzag-menu:select` — a `CustomEvent` whose
`detail` is `{ value }` for the chosen item.

```js
element.addEventListener("zigzag-menu:select", (e) => console.log(e.detail.value))
```

**Programmatic control** (from another Stimulus controller via
[outlets](https://stimulus.hotwired.dev/reference/outlets) or
`getControllerForElementAndIdentifier`): `open()`, `close()`, `isOpen`.

### Tags Input — `zigzag-tags-input`

Type to add tags, backspace/click to remove. Tags are dynamic, so (like
pagination) you provide a `<template>` and Zigzag stamps one out per value.

```html
<div data-controller="zigzag-tags-input" data-part="root"
     data-zigzag-tags-input-name-value="labels"
     data-zigzag-tags-input-value-value='["bug","ui"]'>
  <label data-part="label">Labels</label>
  <div data-part="control" class="flex flex-wrap gap-1">
    <template data-zigzag-tags-input-target="itemTemplate">
      <span data-part="item" class="inline-flex items-center gap-1 rounded bg-slate-200 px-2">
        <div data-part="item-preview">
          <span data-part="item-text"></span>
          <button data-part="item-delete-trigger">×</button>
        </div>
        <input data-part="item-input" />
      </span>
    </template>
    <input data-part="input" placeholder="Add tag…" />
  </div>
  <input data-part="hidden-input" />
</div>
```

**Parts:** `root`, `label`, `control`, `input`, `clear-trigger`, `hidden-input`,
`item`, `item-preview`, `item-text`, `item-delete-trigger`, `item-input`.

**Target:** `itemTemplate` (the tag markup to clone per value).

**Values (options):**

| Attribute                                       | Type    | Default | Description                          |
| ----------------------------------------------- | ------- | ------- | ------------------------------------ |
| `data-zigzag-tags-input-value-value`            | Array   | `[]`    | Initial tags (JSON).                 |
| `data-zigzag-tags-input-name-value`             | String  | `""`    | `name` for form submission.          |
| `data-zigzag-tags-input-max-value`              | Number  | `0`     | Max tags (0 = unlimited).            |
| `data-zigzag-tags-input-allow-duplicates-value` | Boolean | `false` | Allow duplicate tags.                |
| `data-zigzag-tags-input-add-on-paste-value`     | Boolean | `false` | Add tags from pasted, delimited text.|
| `data-zigzag-tags-input-editable-value`         | Boolean | `true`  | Allow editing a tag (double-click).  |
| `data-zigzag-tags-input-disabled-value`         | Boolean | `false` | Disable the input.                   |
| `data-zigzag-tags-input-read-only-value`        | Boolean | `false` | Read-only.                           |
| `data-zigzag-tags-input-required-value`         | Boolean | `false` | Mark required.                       |

**Events:** emits `zigzag-tags-input:change` — `detail` is `{ value: string[] }`.

**Programmatic control:** `value` (getter), `setValue(string[])`, `add(value)`,
`clear()`.

### Time Picker — `zigzag-time-picker`

A time picker with hour/minute/(second)/period columns. Column cells are dynamic,
so you mark each column with `data-unit` and provide a cell `<template>`.

```html
<div data-controller="zigzag-time-picker" data-part="root">
  <div data-part="control">
    <input data-part="input" />
    <button data-part="trigger">🕐</button>
  </div>
  <div data-part="positioner">
    <div data-part="content" class="flex data-[state=closed]:hidden">
      <div data-part="column" data-unit="hour"></div>
      <div data-part="column" data-unit="minute"></div>
      <div data-part="column" data-unit="period"></div>
    </div>
  </div>
  <template data-zigzag-time-picker-target="cellTemplate">
    <button data-part="cell" class="... data-[state=checked]:bg-indigo-600"></button>
  </template>
</div>
```

**Parts:** `root`, `label`, `control`, `input`, `trigger`, `clear-trigger`,
`positioner`, `content`, `column`, `cell`, `spacer`.

**Targets:** `cellTemplate`. Columns carry `data-unit`
(`hour`/`minute`/`second`/`period`).

**Values (options):**

| Attribute                                     | Type    | Default | Description                     |
| --------------------------------------------- | ------- | ------- | ------------------------------- |
| `data-zigzag-time-picker-value-value`         | String  | `""`    | Initial time (`"HH:mm"`).       |
| `data-zigzag-time-picker-allow-seconds-value` | Boolean | `false` | Include a seconds column.       |
| `data-zigzag-time-picker-open-value`          | Boolean | `false` | Open by default.                |
| `data-zigzag-time-picker-name-value`          | String  | `""`    | `name` for form submission.     |
| `data-zigzag-time-picker-disabled-value`      | Boolean | `false` | Disable the picker.             |
| `data-zigzag-time-picker-read-only-value`     | Boolean | `false` | Read-only.                      |

**Events:** emits `zigzag-time-picker:change` (`{ value }`, 24-hour) and
`:open-change`.

**Programmatic control:** `value` (getter, 24-hour `HH:mm:ss`), `setValue(time)`,
`open()`, `close()`, `isOpen`.

### Timer — `zigzag-timer`

A timer / countdown. Segments carry `data-type` (`days`/`hours`/`minutes`/
`seconds`); action triggers carry `data-action`.

```html
<div data-controller="zigzag-timer" data-part="root"
     data-zigzag-timer-target-ms-value="60000"
     data-zigzag-timer-countdown-value="true">
  <div data-part="area">
    <div data-part="item" data-type="minutes"><span data-part="item-value"></span></div>
    <span data-part="separator">:</span>
    <div data-part="item" data-type="seconds"><span data-part="item-value"></span></div>
  </div>
  <div data-part="control">
    <button data-part="action-trigger" data-action="start">Start</button>
    <button data-part="action-trigger" data-action="reset">Reset</button>
  </div>
</div>
```

**Parts:** `root`, `area`, `control`, `item`, `item-value`, `item-label`,
`action-trigger`, `separator`.

**Values (options):**

| Attribute                             | Type    | Default | Description                       |
| ------------------------------------- | ------- | ------- | --------------------------------- |
| `data-zigzag-timer-start-ms-value`    | Number  | `0`     | Starting time in ms.              |
| `data-zigzag-timer-target-ms-value`   | Number  | `0`     | Target time in ms (for countdown).|
| `data-zigzag-timer-countdown-value`   | Boolean | `false` | Count down instead of up.         |
| `data-zigzag-timer-interval-value`    | Number  | `1000`  | Tick interval (ms).               |
| `data-zigzag-timer-auto-start-value`  | Boolean | `false` | Start automatically.              |

**Events:** emits `zigzag-timer:tick` and `zigzag-timer:complete`.

**Programmatic control:** `running` (getter), `start()`, `pause()`, `resume()`, `reset()`.

### Toast — `zigzag-toast`

Stacked toast notifications. Unlike the other components this is imperative and
group-managed, so it does **not** extend `ZagController`. Put the controller on
the toast region and provide a `<template>` for one toast; Zigzag renders one per
toast in the store.

```html
<div data-controller="zigzag-toast" data-zigzag-toast-placement-value="bottom-end"
     class="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
  <template data-zigzag-toast-target="toastTemplate">
    <div data-part="root"
         class="rounded-lg bg-white p-4 shadow-lg data-[state=closed]:opacity-0
                data-[type=error]:bg-red-600 data-[type=error]:text-white">
      <p data-part="title" class="font-medium"></p>
      <p data-part="description" class="text-sm"></p>
      <button data-part="close-trigger" aria-label="Dismiss">×</button>
    </div>
  </template>
</div>
```

Create toasts by calling the controller (via a
[Stimulus outlet](https://stimulus.hotwired.dev/reference/outlets)) or by
dispatching a `zigzag-toast:create` CustomEvent **on the region element**:

```js
const region = document.querySelector('[data-controller~="zigzag-toast"]')
region.dispatchEvent(new CustomEvent("zigzag-toast:create", { detail: { title: "Saved!" } }))
```

**Parts:** `root`, `title`, `description`, `close-trigger`, `action-trigger`
(rendered per toast from the template).

**Target:** `toastTemplate`.

**Values (options):**

| Attribute                             | Type    | Default        | Description                      |
| ------------------------------------- | ------- | -------------- | -------------------------------- |
| `data-zigzag-toast-placement-value`   | String  | `"bottom-end"` | Where toasts appear.             |
| `data-zigzag-toast-duration-value`    | Number  | `5000`         | Default auto-dismiss (ms).       |
| `data-zigzag-toast-max-value`         | Number  | `24`           | Max visible toasts.              |
| `data-zigzag-toast-gap-value`         | Number  | `16`           | Gap between toasts (px).         |
| `data-zigzag-toast-overlap-value`     | Boolean | `false`        | Overlap stacked toasts.          |

**Imperative API:** `create(options)`, `success(options)`, `error(options)`,
`info(options)`, `warning(options)` (each returns the toast id), `dismiss(id?)`,
and `count`. Options: `{ title, description, type, duration, id }`.

### Tour — `zigzag-tour`

A product tour / onboarding walkthrough. Steps are configured as JSON (each with
a CSS `target`); Zigzag positions a single reused content popover over each
target in turn.

```html
<div data-controller="zigzag-tour"
     data-zigzag-tour-steps-value='[
       {"id":"s1","target":"#save","title":"Save","description":"Save your work here."},
       {"id":"s2","target":"#share","title":"Share","description":"Share with your team."}
     ]'>
  <div data-part="backdrop" class="fixed inset-0 bg-black/50"></div>
  <div data-part="spotlight"></div>
  <div data-part="positioner">
    <div data-part="content" class="rounded-lg bg-white p-4 shadow-xl">
      <p data-part="title" class="font-semibold"></p>
      <p data-part="description" class="text-sm"></p>
      <p data-part="progress-text" class="text-xs text-slate-400"></p>
      <button data-part="action-trigger" data-action="prev">Back</button>
      <button data-part="action-trigger" data-action="next">Next</button>
      <button data-part="close-trigger">×</button>
    </div>
  </div>
</div>
```

**Parts:** `backdrop`, `spotlight`, `positioner`, `content`, `title`,
`description`, `progress-text`, `arrow`, `arrow-tip`, `action-trigger`,
`close-trigger`. Action triggers carry `data-action`
(`next`/`prev`/`dismiss`/`skip`).

**Values (options):**

| Attribute                                          | Type    | Default | Description                        |
| -------------------------------------------------- | ------- | ------- | ---------------------------------- |
| `data-zigzag-tour-steps-value`                     | Array   | `[]`    | Steps (JSON, each with a `target`).|
| `data-zigzag-tour-close-on-escape-value`           | Boolean | `true`  | Close on Escape.                   |
| `data-zigzag-tour-close-on-interact-outside-value` | Boolean | `false` | Close on outside click.            |
| `data-zigzag-tour-prevent-interaction-value`       | Boolean | `false` | Block interaction with the page.   |

**Events:** emits `zigzag-tour:status-change` and `:step-change`. Start with the
`zigzag-tour:start` event on the element, or the controller's `start()`.

**Programmatic control:** `open` (getter), `stepId` (getter), `start(id?)`,
`next()`, `prev()`.

### Tree View — `zigzag-tree-view`

A file-tree style hierarchy, authored as nested markup. Each node is a `branch`
(has children) or an `item` (leaf), carrying `data-value`; a branch's children
live in its `branch-content`. Zigzag builds the Zag tree collection from the
structure.

```html
<div data-controller="zigzag-tree-view" data-part="root">
  <div data-part="tree">
    <div data-part="branch" data-value="src">
      <div data-part="branch-control">
        <span data-part="branch-indicator">▸</span>
        <span data-part="branch-text">src</span>
      </div>
      <div data-part="branch-content">
        <div data-part="item" data-value="index"><span data-part="item-text">index.ts</span></div>
      </div>
    </div>
    <div data-part="item" data-value="readme"><span data-part="item-text">README.md</span></div>
  </div>
</div>
```

**Parts:** `root`, `label`, `tree`, `branch`, `branch-control`,
`branch-trigger`, `branch-content`, `branch-text`, `branch-indicator`,
`branch-indent-guide`, `item`, `item-text`, `item-indicator`.

**Values (options):**

| Attribute                                     | Type    | Default    | Description                        |
| --------------------------------------------- | ------- | ---------- | ---------------------------------- |
| `data-zigzag-tree-view-expanded-value`        | Array   | `[]`       | Branch values expanded by default. |
| `data-zigzag-tree-view-selected-value`        | Array   | `[]`       | Node values selected by default.   |
| `data-zigzag-tree-view-selection-mode-value`  | String  | `"single"` | `"single"` or `"multiple"`.        |
| `data-zigzag-tree-view-expand-on-click-value` | Boolean | `true`     | Expand a branch by clicking it.    |

**Events:** emits `zigzag-tree-view:expanded-change` (`{ expandedValue }`) and
`:selection-change` (`{ selectedValue }`).

**Programmatic control:** `expanded` (getter), `selected` (getter),
`expand(values?)`, `collapse(values?)`, `select(values)`.

### Toggle Group — `zigzag-toggle-group`

A set of toggle buttons (e.g. a text-formatting toolbar), single- or
multiple-select, with roving-focus keyboard navigation.

```html
<div data-controller="zigzag-toggle-group" data-part="root"
     data-zigzag-toggle-group-multiple-value="true">
  <button data-part="item" data-value="bold"   class="... data-[state=on]:bg-slate-200">B</button>
  <button data-part="item" data-value="italic" class="... data-[state=on]:bg-slate-200">I</button>
</div>
```

**Parts:** `root`, `item` (each with a `data-value`).

**Values (options):**

| Attribute                                       | Type    | Default        | Description                             |
| ----------------------------------------------- | ------- | -------------- | --------------------------------------- |
| `data-zigzag-toggle-group-value-value`          | Array   | `[]`           | Pressed value(s) by default (JSON).     |
| `data-zigzag-toggle-group-multiple-value`       | Boolean | `false`        | Allow multiple items pressed.           |
| `data-zigzag-toggle-group-disabled-value`       | Boolean | `false`        | Disable the group.                      |
| `data-zigzag-toggle-group-orientation-value`    | String  | `"horizontal"` | `"horizontal"` or `"vertical"`.         |
| `data-zigzag-toggle-group-loop-focus-value`     | Boolean | `true`         | Wrap arrow-key focus.                   |
| `data-zigzag-toggle-group-roving-focus-value`   | Boolean | `true`         | Use roving tabindex.                    |
| `data-zigzag-toggle-group-deselectable-value`   | Boolean | `true`         | Allow toggling an item back off.        |

**Events:** emits `zigzag-toggle-group:change` — `detail` is `{ value: string[] }`.

**Programmatic control:** `value` (getter), `setValue(value)`.

### Tooltip — `zigzag-tooltip`

A tooltip that appears on hover/focus after a delay.

```html
<span data-controller="zigzag-tooltip" class="relative inline-block">
  <button data-part="trigger" class="...">Save</button>
  <div data-part="positioner" class="z-50">
    <div data-part="content"
         class="rounded bg-slate-900 px-2 py-1 text-xs text-white data-[state=closed]:hidden">
      Saves your changes (⌘S)
    </div>
  </div>
</span>
```

**Parts:** `trigger`, `positioner`, `arrow`, `arrow-tip`, `content`.

**Values (options):**

| Attribute                                       | Type    | Default    | Description                            |
| ----------------------------------------------- | ------- | ---------- | -------------------------------------- |
| `data-zigzag-tooltip-open-value`                | Boolean | `false`    | Open by default.                       |
| `data-zigzag-tooltip-open-delay-value`          | Number  | `1000`     | Delay (ms) before showing.             |
| `data-zigzag-tooltip-close-delay-value`         | Number  | `500`      | Delay (ms) before hiding.              |
| `data-zigzag-tooltip-placement-value`           | String  | `"bottom"` | Popper placement.                      |
| `data-zigzag-tooltip-gutter-value`              | Number  | `8`        | Gap (px) between trigger and content.  |
| `data-zigzag-tooltip-interactive-value`         | Boolean | `false`    | Keep open while hovering the content.  |
| `data-zigzag-tooltip-close-on-escape-value`     | Boolean | `true`     | Close on Escape.                       |
| `data-zigzag-tooltip-close-on-pointer-down-value` | Boolean | `true`   | Close when the trigger is pressed.     |

**Events:** emits `zigzag-tooltip:change` — `detail` is `{ open }`.

**Programmatic control:** `open()`, `close()`, `isOpen`.

## Styling with Tailwind

Zag reflects machine state onto every part as `data-*` attributes, which pair
perfectly with Tailwind's arbitrary-variant syntax:

- `data-[state=open]` / `data-[state=closed]` — open/closed parts
- `data-[highlighted]` — the item under the cursor / keyboard focus
- `data-[disabled]` — disabled items

```html
<div data-part="content"
     class="transition data-[state=closed]:opacity-0 data-[state=closed]:hidden">
```

See [`examples/index.html`](examples/index.html) for a complete, styled page.
Run it with:

```bash
npm run build
npx serve .   # then open http://localhost:3000/examples/index.html
```

## Adding a component

Zigzag's base — [`ZagController`](src/zag_controller.ts) — handles the entire
Zag lifecycle (create machine → start → re-spread props on every state change →
clean up). A new component is mostly declarative: point it at a Zag machine and
describe how each anatomy part maps to the DOM.

```ts
import * as accordion from "@zag-js/accordion"
import { ZagController, type PartsMap } from "zigzag"

export class AccordionController extends ZagController<accordion.Api> {
  static values = { collapsible: { type: Boolean, default: true } }
  declare readonly collapsibleValue: boolean

  static parts: PartsMap<accordion.Api> = {
    root: (api) => api.getRootProps(),
    // singleton / stateless parts → one function
    // collection parts → { each: (api, el) => ... }, reading data-* off the element
    item:        { each: (api, el) => api.getItemProps({ value: el.dataset.value! }) },
    itemTrigger: { each: (api, el) => api.getItemTriggerProps({ value: el.dataset.value! }) },
    itemContent: { each: (api, el) => api.getItemContentProps({ value: el.dataset.value! }) },
  }

  protected machine: accordion.Machine = accordion.machine
  protected connectApi = accordion.connect

  protected get machineProps() {
    return { collapsible: this.collapsibleValue }
  }

  // Re-configure the running machine when a value changes:
  collapsibleValueChanged() { this.reconfigure() }
}
```

Then register it (`application.register("zigzag-accordion", AccordionController)`)
and author markup with matching `data-part` attributes. That's it — start,
state syncing, event listeners, nested-controller scoping, and teardown are all
inherited.

## Development

```bash
npm install
npm run build       # bundle ESM + CJS + type declarations (tsup)
npm run typecheck   # tsc --noEmit
npm test            # vitest (happy-dom) — drives real Stimulus + real Zag machines
npm run dev         # tsup --watch
```

## How it works

Each controller wraps Zag's framework-agnostic
[`VanillaMachine`](https://www.npmjs.com/package/@zag-js/vanilla):

1. `connect()` builds the machine from your `data-*-value` options and starts it.
2. On every state transition, the controller re-runs `connect(service, normalize)`
   and spreads the resulting props (`aria-*`, `data-state`, event handlers, …)
   onto the matching `[data-part]` elements via Zag's `spreadProps` (which diffs
   attributes and swaps listeners in place).
3. `disconnect()` removes listeners and stops the machine.

## License

[MIT](LICENSE)
