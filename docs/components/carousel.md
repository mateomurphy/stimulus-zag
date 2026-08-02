# Carousel

A slide gallery with prev/next, indicators, and optional autoplay. Slides are
authored as `item` parts (index from DOM order drives `slideCount`); indicators
are dynamic, so you provide a `<template>` and stimulus-zag stamps one per page.

<Demo src="carousel" />

<<< ../demos/carousel.html

## Parts

`root`, `control`, `prev-trigger`, `next-trigger`, `item-group`,
`item`, `indicator-group`, `indicator`, `autoplay-trigger`, `progress-text`.

**Targets:** `indicators`, `indicatorTemplate`.

## Values

| Attribute                                     | Type    | Default        | Description                     |
| --------------------------------------------- | ------- | -------------- | ------------------------------- |
| `data-zag-carousel-page-value`             | Number  | `0`            | Initial page.                   |
| `data-zag-carousel-slides-per-page-value`  | Number  | `1`            | Slides shown per page.          |
| `data-zag-carousel-orientation-value`      | String  | `"horizontal"` | `"horizontal"` or `"vertical"`. |
| `data-zag-carousel-spacing-value`          | String  | `"0px"`        | Gap between slides.             |
| `data-zag-carousel-loop-value`             | Boolean | `false`        | Loop past the ends.             |
| `data-zag-carousel-allow-mouse-drag-value` | Boolean | `false`        | Drag to scroll with a mouse.    |
| `data-zag-carousel-autoplay-value`         | Boolean | `false`        | Auto-advance slides.            |

## Events

Emits `zag-carousel:change` — `detail` is `{ page }`.

## Programmatic control

`page` (getter), `next()`, `previous()`, `scrollTo(page)`.
