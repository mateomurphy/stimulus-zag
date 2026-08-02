# Rails

stimulus-zag works in any Stimulus app. In Rails there are two ways to install
it — pick the one that matches how your app handles JavaScript.

## With a bundler (esbuild, Vite, Webpacker)

If your app uses `jsbundling-rails`, `vite_rails`, or similar, install the npm
package and register the controllers — see
[Getting started](/guide/getting-started). This gives you the smallest bundle,
because unused components tree-shake away.

## With importmap-rails (the gem)

Importmap apps don't bundle, so pulling in stimulus-zag from a CDN would mean
pinning it *and* its ~38 `@zag-js/*` dependencies. The **`stimulus-zag` gem**
avoids that: it ships a single self-contained bundle and pins it for you.

Add it to your `Gemfile`:

```ruby
gem "stimulus-zag"
```

Then install:

```sh
bundle install
bin/rails generate stimulus_zag:install
```

The generator adds the registration to your Stimulus entrypoint:

```js
// app/javascript/controllers/application.js
import { registerStimulusZag } from "stimulus-zag"
registerStimulusZag(application)
```

That's it. The gem serves the bundle through the asset pipeline (Propshaft or
Sprockets) and contributes the `stimulus-zag` importmap pin automatically, so
there's nothing to add to `config/importmap.rb`.

::: tip Requires stimulus-rails
The bundle imports `@hotwired/stimulus`, which your app already provides via
[stimulus-rails](https://github.com/hotwired/stimulus-rails). No extra pin
needed.
:::

### Prefer CDN / granular pins?

If you'd rather resolve the package and each Zag dependency from a CDN (for
example, to share a single copy with other Zag-based libraries), let
importmap-rails generate the pins instead:

```sh
bin/importmap pin stimulus-zag
```

That writes granular pins to `config/importmap.rb`, which override the gem's
vendored pin. You can then drop the gem if you only wanted it for delivery.

## Registering a subset

However you install it, you can register only the controllers you use instead of
all 37:

```js
import { MenuController, DialogController } from "stimulus-zag"
application.register("zag-menu", MenuController)
application.register("zag-dialog", DialogController)
```
