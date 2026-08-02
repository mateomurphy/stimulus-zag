---
layout: home

hero:
  name: stimulus-zag
  text: Headless components for Rails + Stimulus
  tagline: Accessible behavior powered by Zag.js. Bring your own Tailwind styles.
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: Components
      link: /components/menu
    - theme: alt
      text: GitHub
      link: https://github.com/mateomurphy/stimulus-zag

features:
  - title: Truly headless
    details: Every component ships behavior and accessibility only — no styles. You write plain HTML with data-part attributes and class it however you like.
  - title: Built on Zag.js
    details: State machines from Zag.js drive focus management, keyboard navigation, and ARIA, wrapped in idiomatic Stimulus controllers.
  - title: Made for Hotwire
    details: Namespaced zag-* identifiers, Stimulus values for options, and real hidden inputs for form controls — drop them into any Rails view.
  - title: Tailwind-friendly
    details: State is exposed as data-attributes (data-[state=open], data-[highlighted]) so you can style every state with Tailwind variants.
---
