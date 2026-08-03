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
  // VitePress toggles `.dark` on <html>; the shadcn tokens key off it too.
  darkMode: ["class", ".dark"],
  theme: {
    extend: {
      // shadcn/ui semantic colors → CSS vars (channels) defined in shadcn.css.
      // Wrapped with the color function + <alpha-value> so opacity modifiers
      // (bg-primary/10, ring-ring/50, …) work.
      colors: {
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "oklch(var(--popover) / <alpha-value>)",
          foreground: "oklch(var(--popover-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "oklch(var(--card) / <alpha-value>)",
          foreground: "oklch(var(--card-foreground) / <alpha-value>)",
        },
        success: {
          DEFAULT: "hsl(var(--success) / <alpha-value>)",
          foreground: "hsl(var(--success-foreground) / <alpha-value>)",
        },
        warning: {
          DEFAULT: "hsl(var(--warning) / <alpha-value>)",
          foreground: "hsl(var(--warning-foreground) / <alpha-value>)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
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
          text: "Components",
          items: [
            { text: "Accordion", link: "/components/accordion" },
            { text: "Angle Slider", link: "/components/angle-slider" },
            { text: "Avatar", link: "/components/avatar" },
            { text: "Carousel", link: "/components/carousel" },
            { text: "Checkbox", link: "/components/checkbox" },
            { text: "Clipboard", link: "/components/clipboard" },
            { text: "Collapsible", link: "/components/collapsible" },
            { text: "Color Picker", link: "/components/color-picker" },
            { text: "Combobox", link: "/components/combobox" },
            { text: "Date Picker", link: "/components/date-picker" },
            { text: "Dialog", link: "/components/dialog" },
            { text: "Editable", link: "/components/editable" },
            { text: "File Upload", link: "/components/file-upload" },
            { text: "Hover Card", link: "/components/hover-card" },
            { text: "Menu", link: "/components/menu" },
            { text: "Number Input", link: "/components/number-input" },
            { text: "Pagination", link: "/components/pagination" },
            { text: "Pin Input", link: "/components/pin-input" },
            { text: "Popover", link: "/components/popover" },
            { text: "Progress", link: "/components/progress" },
            { text: "QR Code", link: "/components/qr-code" },
            { text: "Radio Group", link: "/components/radio-group" },
            { text: "Rating Group", link: "/components/rating-group" },
            { text: "Select", link: "/components/select" },
            { text: "Signature Pad", link: "/components/signature-pad" },
            { text: "Slider", link: "/components/slider" },
            { text: "Splitter", link: "/components/splitter" },
            { text: "Switch", link: "/components/switch" },
            { text: "Tabs", link: "/components/tabs" },
            { text: "Tags Input", link: "/components/tags-input" },
            { text: "Time Picker", link: "/components/time-picker" },
            { text: "Timer", link: "/components/timer" },
            { text: "Toast", link: "/components/toast" },
            { text: "Toggle Group", link: "/components/toggle-group" },
            { text: "Tooltip", link: "/components/tooltip" },
            { text: "Tour", link: "/components/tour" },
            { text: "Tree View", link: "/components/tree-view" },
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
