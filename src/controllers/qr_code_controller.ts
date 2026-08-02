import * as qrCode from "@zag-js/qr-code"
import { ZagController, type PartsMap } from "../zag_controller"

type QrCodeApi = qrCode.Api

/**
 * Headless QR code.
 *
 * ```html
 * <div data-controller="zag-qr-code" data-part="root"
 *      data-zag-qr-code-value-value="https://example.com">
 *   <svg data-part="frame"><path data-part="pattern" /></svg>
 *   <div data-part="overlay"><img src="/logo.png" /></div>
 * </div>
 * ```
 *
 * Emits `zag-qr-code:change` with `detail` `{ value }`.
 */
export class QrCodeController extends ZagController<QrCodeApi> {
  static identifier = "zag-qr-code"

  static values = {
    value: { type: String, default: "" },
    encoding: { type: Object, default: {} },
    pixelSize: { type: Number, default: 10 },
  }

  declare valueValue: string
  declare readonly encodingValue: Record<string, unknown>
  declare readonly pixelSizeValue: number

  static parts: PartsMap<QrCodeApi> = {
    root: (api) => api.getRootProps(),
    frame: (api) => api.getFrameProps(),
    pattern: (api) => api.getPatternProps(),
    overlay: (api) => api.getOverlayProps(),
    downloadTrigger: (api) =>
      api.getDownloadTriggerProps({ mimeType: "image/png", fileName: "qr-code.png" }),
  }

  protected machine: qrCode.Machine = qrCode.machine
  protected connectApi = qrCode.connect

  protected get machineProps() {
    return {
      value: this.valueValue,
      pixelSize: this.pixelSizeValue,
      ...(Object.keys(this.encodingValue).length ? { encoding: this.encodingValue } : {}),
      onValueChange: (details: qrCode.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
    }
  }

  /** The encoded value. */
  get value(): string {
    return this.api?.value ?? ""
  }

  setValue(value: string): void {
    // `value` is controlled; write through the Stimulus value.
    this.valueValue = value
  }

  valueValueChanged(): void {
    this.reconfigure()
  }

  pixelSizeValueChanged(): void {
    this.reconfigure()
  }
}
