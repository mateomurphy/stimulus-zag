import DefaultTheme from "vitepress/theme"
import type { Theme } from "vitepress"
import Demo from "../components/Demo.vue"
import "./shadcn.css"
import "./tailwind.css"
import "./custom.css"

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("Demo", Demo)

    // Start Stimulus on the client so the live demos become interactive.
    if (!import.meta.env.SSR) {
      import("./stimulus").then((m) => m.startStimulus())
    }
  },
} satisfies Theme
