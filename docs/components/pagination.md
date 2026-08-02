# Pagination

Page navigation. Unlike the other components, the page buttons are **dynamic** —
Zag decides which page numbers and ellipses to show. You provide `<template>`s
and stimulus-zag stamps them into the list as the page changes.

<Demo src="pagination" />

<<< ../demos/pagination.html

## Parts

`root`, `prev-trigger`, `next-trigger`, `first-trigger`,
`last-trigger`, `item`, `ellipsis`.

**Targets:** `list` (where items render), `pageTemplate`, `ellipsisTemplate`.

## Values

| Attribute                                     | Type   | Default | Description                          |
| --------------------------------------------- | ------ | ------- | ------------------------------------ |
| `data-zag-pagination-count-value`          | Number | `0`     | Total number of items.               |
| `data-zag-pagination-page-size-value`      | Number | `10`    | Items per page.                      |
| `data-zag-pagination-page-value`           | Number | `1`     | Current page (also drives updates).  |
| `data-zag-pagination-sibling-count-value`  | Number | `1`     | Page buttons shown around the current.|

## Events

Emits `zag-pagination:change` — `detail` is `{ page, pageSize }`.

## Programmatic control

`page` (getter), `totalPages` (getter), `setPage(page)`,
`next()`, `previous()`.
