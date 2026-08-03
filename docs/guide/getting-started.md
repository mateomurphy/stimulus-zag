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

Or, when you bundle your JavaScript, register only what you use so the rest
tree-shakes away. The `register` helper reads each controller's identifier:

```js
import { Application } from "@hotwired/stimulus"
import { register, MenuController } from "stimulus-zag"

const application = Application.start()
register(application, MenuController)
```

Each controller is also available on its own subpath, if you prefer explicit
per-component imports (`stimulus-zag/<component>`):

```js
import { MenuController } from "stimulus-zag/menu"
import { DialogController } from "stimulus-zag/dialog"
```

Both forms bundle the same thanks to tree-shaking; the subpath is just more
explicit and works in environments that don't tree-shake.

### Rails

Using **importmap-rails** or **esbuild / jsbundling**? See the
[Rails guide](/guide/rails) — the companion gem removes the need to pin every
Zag package for importmap apps, and there's a bundle-size breakdown for
selective registration.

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
