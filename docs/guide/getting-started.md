# Getting started

## Install

```sh
npm install stimulus-zag
```

`@hotwired/stimulus` is a peer dependency (v3+); the relevant `@zag-js/*`
packages come along as dependencies.

## Register the controllers

Register everything at once:

```js
import { Application } from "@hotwired/stimulus"
import { registerStimulusZag } from "stimulus-zag"

const application = Application.start()
registerStimulusZag(application)
```

Or, to keep your bundle small, register only what you use:

```js
import { Application } from "@hotwired/stimulus"
import { MenuController } from "stimulus-zag"

const application = Application.start()
application.register("zag-menu", MenuController)
```

### With importmap-rails

If your Rails app uses `importmap-rails`, pin the package and the Zag machines
it needs, then register in your Stimulus entrypoint:

```rb
# config/importmap.rb
pin "stimulus-zag", to: "https://ga.jspm.io/npm:stimulus-zag/dist/index.js"
```

Bundlers (esbuild, Vite, Webpacker) work with the plain `import` above and are
the smoother path if you already have one.

## Add a component

Author the markup with `data-part` attributes that match the component's
anatomy, add the `data-controller`, and style it however you like:

<Demo src="menu" />

<<< ../demos/menu.html

That's it — no build-time templates, no per-component setup. The controller
connects on page load (and after any Turbo navigation).

## Next steps

- Learn how state maps to [styling hooks](/guide/styling).
- Browse the [components](/components/menu).
