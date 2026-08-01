import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  target: "es2020",
  // Keep runtime deps external so the consuming app's bundler resolves and
  // dedupes them (important for @zag-js/* which share internal state).
  external: ["@hotwired/stimulus", /^@zag-js\//],
})
