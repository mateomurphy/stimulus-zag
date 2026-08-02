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
  // All demo markup lives inside `.demo-preview`. Prefixing every utility with
  // that selector raises their specificity (0,2,0) so they win over VitePress's
  // `.vp-doc <el>` content styles (0,1,1) that otherwise bleed into the demos.
  important: ".demo-preview",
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
            { text: "Rails", link: "/guide/rails" },
            { text: "Styling", link: "/guide/styling" },
          ],
        },
      ],
      "/components/": [
        {
          text: "Forms & inputs",
          collapsed: false,
          items: [
            { text: "Checkbox", link: "/components/checkbox" },
            { text: "Radio Group", link: "/components/radio-group" },
            { text: "Switch", link: "/components/switch" },
            { text: "Toggle Group", link: "/components/toggle-group" },
            { text: "Slider", link: "/components/slider" },
            { text: "Angle Slider", link: "/components/angle-slider" },
            { text: "Number Input", link: "/components/number-input" },
            { text: "Pin Input", link: "/components/pin-input" },
            { text: "Rating Group", link: "/components/rating-group" },
            { text: "Editable", link: "/components/editable" },
            { text: "Tags Input", link: "/components/tags-input" },
            { text: "Select", link: "/components/select" },
            { text: "Combobox", link: "/components/combobox" },
            { text: "Date Picker", link: "/components/date-picker" },
            { text: "Time Picker", link: "/components/time-picker" },
            { text: "Color Picker", link: "/components/color-picker" },
            { text: "File Upload", link: "/components/file-upload" },
            { text: "Signature Pad", link: "/components/signature-pad" },
          ],
        },
        {
          text: "Overlays",
          collapsed: false,
          items: [
            { text: "Menu", link: "/components/menu" },
            { text: "Dialog", link: "/components/dialog" },
            { text: "Popover", link: "/components/popover" },
            { text: "Tooltip", link: "/components/tooltip" },
            { text: "Hover Card", link: "/components/hover-card" },
            { text: "Toast", link: "/components/toast" },
            { text: "Tour", link: "/components/tour" },
          ],
        },
        {
          text: "Navigation & disclosure",
          collapsed: false,
          items: [
            { text: "Accordion", link: "/components/accordion" },
            { text: "Collapsible", link: "/components/collapsible" },
            { text: "Tabs", link: "/components/tabs" },
            { text: "Pagination", link: "/components/pagination" },
            { text: "Tree View", link: "/components/tree-view" },
          ],
        },
        {
          text: "Data display & media",
          collapsed: false,
          items: [
            { text: "Avatar", link: "/components/avatar" },
            { text: "Carousel", link: "/components/carousel" },
            { text: "Progress", link: "/components/progress" },
            { text: "Timer", link: "/components/timer" },
            { text: "QR Code", link: "/components/qr-code" },
            { text: "Splitter", link: "/components/splitter" },
            { text: "Clipboard", link: "/components/clipboard" },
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
