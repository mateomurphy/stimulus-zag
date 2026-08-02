# File Upload

Drag-and-drop file upload. The accepted-file list is dynamic, so you provide an
`<template>` for one item and stimulus-zag stamps one out per file.

<Demo src="file-upload" />

<<< ../demos/file-upload.html

## Parts

`root`, `label`, `dropzone`, `trigger`, `clear-trigger`,
`hidden-input`, `item-group`, `item`, `item-name`, `item-size-text`,
`item-preview`, `item-delete-trigger`.

## Values

| Attribute                                      | Type    | Default | Description                        |
| ---------------------------------------------- | ------- | ------- | ---------------------------------- |
| `data-zag-file-upload-accept-value`         | String  | `""`    | Accepted MIME types / extensions.  |
| `data-zag-file-upload-max-files-value`      | Number  | `1`     | Maximum number of files.           |
| `data-zag-file-upload-max-file-size-value`  | Number  | `0`     | Max file size in bytes (0 = none). |
| `data-zag-file-upload-directory-value`      | Boolean | `false` | Allow directory selection.         |
| `data-zag-file-upload-name-value`           | String  | `""`    | `name` for form submission.        |
| `data-zag-file-upload-disabled-value`       | Boolean | `false` | Disable uploads.                   |
| `data-zag-file-upload-required-value`       | Boolean | `false` | Mark required.                     |

## Events

Emits `zag-file-upload:change` (`{ acceptedFiles, rejectedFiles }`)
and `:reject`.

## Programmatic control

`files` (getter), `setFiles(File[])`, `clear()`, `open()`.
