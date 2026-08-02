# stimulus-zag

Headless, accessible UI components for **Rails + Stimulus**, powered by
[Zag.js](https://zagjs.com) finite state machines. stimulus-zag ships the *behavior*
(keyboard nav, focus management, ARIA, open/close state) as Stimulus
controllers — you bring the markup and style it with Tailwind (or anything
else).

- **Accessible by default** — all the WAI-ARIA details are handled by Zag.js.
- **Headless** — zero opinions about styling. Author plain HTML, add classes.
- **Rails-native DX** — plain `data-controller` / `data-part` attributes, no JSX.
- **Complete** — **37 components** wrapping the full Zag.js catalog.
- **Tiny** — the library itself is a thin adapter; Zag machines are shared deps.

## 📖 Documentation

Full docs, with a live interactive demo and the values/parts/events reference
for every component, live at:

### **<https://mateomurphy.github.io/stimulus-zag/>**

- [Getting started](https://mateomurphy.github.io/stimulus-zag/guide/getting-started)
- [Styling](https://mateomurphy.github.io/stimulus-zag/guide/styling)
- [Components](https://mateomurphy.github.io/stimulus-zag/components/menu)

Run the docs locally with `npm run docs:dev`.

## Installation

```bash
npm install stimulus-zag @hotwired/stimulus
# or: yarn add / bun add / pnpm add
```

stimulus-zag is distributed as an npm package, so it works with any modern Rails JS
setup that bundles JavaScript — `jsbundling-rails` (esbuild/rollup), `vite_rails`,
Webpacker, etc. `@hotwired/stimulus` is a peer dependency.

**Using importmap-rails?** Add the companion gem instead — it ships a
self-contained bundle so you don't have to pin every `@zag-js/*` package:

```ruby
# Gemfile
gem "stimulus-zag"
```

```sh
bundle install
bin/rails generate stimulus_zag:install
```

See the [Rails guide](https://mateomurphy.github.io/stimulus-zag/guide/rails) for
details.

## Setup

Register the controllers on your Stimulus application:

```js
// app/javascript/controllers/index.js
import { Application } from "@hotwired/stimulus"
import { registerStimulusZag } from "stimulus-zag"

const application = Application.start()
registerStimulusZag(application)
```

When you bundle your JS (esbuild, Vite, Webpacker), register only what you use so
the rest tree-shakes away — the `register` helper reads each controller's
identifier:

```js
import { register, MenuController, DialogController } from "stimulus-zag"
register(application, MenuController, DialogController)
```

Registering all 37 is ~731 KB bundled; Menu + Dialog is ~131 KB. See the
[Rails guide](https://mateomurphy.github.io/stimulus-zag/guide/rails) for the
importmap gem and a full size breakdown.

## The `data-part` convention

Every component maps its [Zag anatomy](https://zagjs.com) onto your DOM through
`data-part` attributes. You write semantic HTML, tag each element with the part
it plays, and stimulus-zag wires up the behavior on connect and re-applies it on every
state change:

```html
<div data-controller="zag-menu">
  <button data-part="trigger">…</button>
  <div data-part="positioner">
    <div data-part="content">
      <button data-part="item" data-value="edit">Edit</button>
    </div>
  </div>
</div>
```

Collection parts (like menu `item`s) identify themselves with `data-value`.
Mark one disabled with `data-disabled`. Multi-word parts use the kebab-case name
Zag emits — e.g. the accordion's item trigger is `data-part="item-trigger"`.

State is reflected back onto each part as `data-*` attributes
(`data-[state=open]`, `data-[highlighted]`, `data-[disabled]`, …) so you style
every state with Tailwind's arbitrary variants. See the
[Styling guide](https://mateomurphy.github.io/stimulus-zag/guide/styling) for the
full list and a couple of important gotchas (hiding collapsed parts before the
controller connects, and stacking popups with `z-*`).

## Components

All 37 components — each with a live demo and its full options / parts / events
reference — are documented on the
[docs site](https://mateomurphy.github.io/stimulus-zag/components/menu).

**Forms & inputs:**
[Checkbox](https://mateomurphy.github.io/stimulus-zag/components/checkbox) ·
[Radio Group](https://mateomurphy.github.io/stimulus-zag/components/radio-group) ·
[Switch](https://mateomurphy.github.io/stimulus-zag/components/switch) ·
[Toggle Group](https://mateomurphy.github.io/stimulus-zag/components/toggle-group) ·
[Slider](https://mateomurphy.github.io/stimulus-zag/components/slider) ·
[Angle Slider](https://mateomurphy.github.io/stimulus-zag/components/angle-slider) ·
[Number Input](https://mateomurphy.github.io/stimulus-zag/components/number-input) ·
[Pin Input](https://mateomurphy.github.io/stimulus-zag/components/pin-input) ·
[Rating Group](https://mateomurphy.github.io/stimulus-zag/components/rating-group) ·
[Editable](https://mateomurphy.github.io/stimulus-zag/components/editable) ·
[Tags Input](https://mateomurphy.github.io/stimulus-zag/components/tags-input) ·
[Select](https://mateomurphy.github.io/stimulus-zag/components/select) ·
[Combobox](https://mateomurphy.github.io/stimulus-zag/components/combobox) ·
[Date Picker](https://mateomurphy.github.io/stimulus-zag/components/date-picker) ·
[Time Picker](https://mateomurphy.github.io/stimulus-zag/components/time-picker) ·
[Color Picker](https://mateomurphy.github.io/stimulus-zag/components/color-picker) ·
[File Upload](https://mateomurphy.github.io/stimulus-zag/components/file-upload) ·
[Signature Pad](https://mateomurphy.github.io/stimulus-zag/components/signature-pad)

**Overlays:**
[Menu](https://mateomurphy.github.io/stimulus-zag/components/menu) ·
[Dialog](https://mateomurphy.github.io/stimulus-zag/components/dialog) ·
[Popover](https://mateomurphy.github.io/stimulus-zag/components/popover) ·
[Tooltip](https://mateomurphy.github.io/stimulus-zag/components/tooltip) ·
[Hover Card](https://mateomurphy.github.io/stimulus-zag/components/hover-card) ·
[Toast](https://mateomurphy.github.io/stimulus-zag/components/toast) ·
[Tour](https://mateomurphy.github.io/stimulus-zag/components/tour)

**Navigation & disclosure:**
[Accordion](https://mateomurphy.github.io/stimulus-zag/components/accordion) ·
[Collapsible](https://mateomurphy.github.io/stimulus-zag/components/collapsible) ·
[Tabs](https://mateomurphy.github.io/stimulus-zag/components/tabs) ·
[Pagination](https://mateomurphy.github.io/stimulus-zag/components/pagination) ·
[Tree View](https://mateomurphy.github.io/stimulus-zag/components/tree-view)

**Data display & media:**
[Avatar](https://mateomurphy.github.io/stimulus-zag/components/avatar) ·
[Carousel](https://mateomurphy.github.io/stimulus-zag/components/carousel) ·
[Progress](https://mateomurphy.github.io/stimulus-zag/components/progress) ·
[Timer](https://mateomurphy.github.io/stimulus-zag/components/timer) ·
[QR Code](https://mateomurphy.github.io/stimulus-zag/components/qr-code) ·
[Splitter](https://mateomurphy.github.io/stimulus-zag/components/splitter) ·
[Clipboard](https://mateomurphy.github.io/stimulus-zag/components/clipboard)

## Adding a component

stimulus-zag's base — [`ZagController`](src/zag_controller.ts) — handles the entire
Zag lifecycle (create machine → start → re-spread props on every state change →
clean up). A new component is mostly declarative: point it at a Zag machine and
describe how each anatomy part maps to the DOM.

```ts
import * as accordion from "@zag-js/accordion"
import { ZagController, type PartsMap } from "stimulus-zag"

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

Then register it (`application.register("zag-accordion", AccordionController)`)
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

npm run docs:dev    # run the documentation site locally (VitePress)
npm run docs:build  # build the documentation site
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
