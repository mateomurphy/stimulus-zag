# QR Code

Renders a QR code as SVG for any value.

<Demo src="qr-code" />

<<< ../demos/qr-code.html

## Parts

`root`, `frame`, `pattern`, `overlay`, `download-trigger`.

## Values

| Attribute                             | Type   | Default | Description                 |
| ------------------------------------- | ------ | ------- | --------------------------- |
| `data-zag-qr-code-value-value`     | String | `""`    | The value to encode.        |
| `data-zag-qr-code-pixel-size-value`| Number | `10`    | Size of each QR module.     |

## Events

Emits `zag-qr-code:change` — `detail` is `{ value }`.

## Programmatic control

`value` (getter), `setValue(value)`.
