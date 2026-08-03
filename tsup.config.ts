import { defineConfig } from "tsup"
import { readdirSync } from "node:fs"

// One entry per controller so consumers can import a single component via a
// subpath (e.g. `stimulus-zag/menu`). Keys are kebab-cased and become the file
// names in dist (menu.js, color-picker.js, …), matching the `exports` wildcard.
const componentEntries = Object.fromEntries(
  readdirSync("src/controllers")
    .filter((file) => file.endsWith("_controller.ts"))
    .map((file) => [
      file.replace(/_controller\.ts$/, "").replace(/_/g, "-"),
      `src/controllers/${file}`,
    ]),
)

export default defineConfig([
  // npm package: keep runtime deps external so the consuming app's bundler
  // resolves and dedupes them (important for @zag-js/* which share internal state).
  {
    entry: { index: "src/index.ts", ...componentEntries },
    format: ["esm", "cjs"],
    dts: true,
    clean: true,
    sourcemap: true,
    treeshake: true,
    splitting: true,
    target: "es2020",
    external: ["@hotwired/stimulus", /^@zag-js\//],
  },
  // Rails gem: a self-contained ESM bundle with @zag-js/* included, so an
  // importmap app needs a single pin instead of one per Zag package. Stimulus
  // stays external — Rails apps already provide it via stimulus-rails, and the
  // app's importmap resolves the bare `@hotwired/stimulus` specifier.
  {
    entry: { "stimulus-zag": "src/index.ts" },
    format: ["esm"],
    dts: false,
    clean: false,
    sourcemap: false,
    treeshake: true,
    minify: true,
    target: "es2020",
    outDir: "app/assets/javascripts",
    external: ["@hotwired/stimulus"],
    // Dependencies are external by default; force the runtime deps to be bundled
    // so the served file is self-contained.
    noExternal: [/^@zag-js\//, /^@internationalized\//],
  },
])
