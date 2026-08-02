import { defineConfig } from "vitepress"
import { fileURLToPath, URL } from "node:url"
import tailwindcss from "tailwindcss"
import autoprefixer from "autoprefixer"

const tailwindConfig = {
  // Scan the docs pages, demo fragments, and theme components for classes.
  content: ["./docs/**/*.{md,vue,html}"],
  // Preflight would reset VitePress's own theme styles; the demos only need
  // Tailwind's utilities, so leave the docs typography alone.
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: [],
}

export default defineConfig({
  title: "stimulus-zag",
  description:
    "Headless, accessible UI components for Rails + Stimulus, powered by Zag.js. Bring your own Tailwind styles.",
  lang: "en-US",
  // GitHub project pages are served under /<repo>/.
  base: "/stimulus-zag/",
  cleanUrls: true,
  lastUpdated: true,
  head: [["link", { rel: "icon", type: "image/svg+xml", href: "/stimulus-zag/favicon.svg" }]],

  themeConfig: {
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "Components", link: "/components/menu" },
      {
        text: "npm",
        link: "https://www.npmjs.com/package/stimulus-zag",
      },
    ],

    sidebar: {
      "/guide/": [
        {
          text: "Guide",
          items: [
            { text: "Introduction", link: "/guide/introduction" },
            { text: "Getting started", link: "/guide/getting-started" },
            { text: "Styling", link: "/guide/styling" },
          ],
        },
      ],
      "/components/": [
        {
          text: "Components",
          items: [
            { text: "Menu", link: "/components/menu" },
            { text: "Accordion", link: "/components/accordion" },
            { text: "Tabs", link: "/components/tabs" },
            { text: "Dialog", link: "/components/dialog" },
            { text: "Color Picker", link: "/components/color-picker" },
          ],
        },
      ],
    },

    socialLinks: [{ icon: "github", link: "https://github.com/mateomurphy/stimulus-zag" }],

    search: { provider: "local" },

    editLink: {
      pattern: "https://github.com/mateomurphy/stimulus-zag/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },
  },

  vite: {
    resolve: {
      alias: {
        // Live demos import the library straight from source, so the docs
        // always reflect the current controllers without a build step.
        "stimulus-zag": fileURLToPath(new URL("../../src/index.ts", import.meta.url)),
      },
    },
    css: {
      postcss: {
        plugins: [tailwindcss(tailwindConfig), autoprefixer()],
      },
    },
  },
})
