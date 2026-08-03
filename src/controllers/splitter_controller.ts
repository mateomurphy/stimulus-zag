import * as splitter from "@zag-js/splitter"
import { ZagController, type PartsMap } from "../zag_controller"

type SplitterApi = splitter.Api

/**
 * Headless resizable split panels.
 *
 * Panels carry `data-panel-id`; resize triggers carry `data-id` naming the two
 * adjacent panels (`"a:b"`). The `panels` config is derived from the DOM.
 *
 * ```html
 * <div data-controller="zag-splitter" data-part="root"
 *      data-zag-splitter-size-value="[50,50]">
 *   <div data-part="panel" data-panel-id="a">A</div>
 *   <div data-part="resize-trigger" data-id="a:b"></div>
 *   <div data-part="panel" data-panel-id="b">B</div>
 * </div>
 * ```
 *
 * Emits `zag-splitter:resize` with `detail` `{ size }`.
 */
export class SplitterController extends ZagController<SplitterApi> {
  static identifier = "zag-splitter"

  static values = {
    size: { type: Array, default: [] as number[] },
    orientation: { type: String, default: "horizontal" },
  }

  declare readonly sizeValue: number[]
  declare readonly orientationValue: string

  static parts: PartsMap<SplitterApi> = {
    root: (api) => api.getRootProps(),
    panel: { each: (api, el) => api.getPanelProps({ id: el.dataset.panelId ?? "" }) },
    resizeTrigger: {
      each: (api, el) =>
        api.getResizeTriggerProps({ id: (el.dataset.id ?? "") as `${string}:${string}` }),
    },
  }

  protected machine: splitter.Machine = splitter.machine
  protected connectApi = splitter.connect

  protected get machineProps() {
    return {
      panels: this.panels,
      orientation: this.orientationValue as splitter.Props["orientation"],
      ...(this.sizeValue.length ? { defaultSize: this.sizeValue } : {}),
      onResize: (details: splitter.ResizeDetails) => {
        this.dispatch("resize", { detail: details })
      },
    }
  }

  /** The current panel sizes (percentages). */
  get sizes(): number[] {
    return this.api?.getSizes() ?? []
  }

  setSizes(sizes: number[]): void {
    this.api?.setSizes(sizes)
  }

  private get panels(): Array<{ id: string }> {
    return Array.from(this.element.querySelectorAll<HTMLElement>('[data-part="panel"]')).map(
      (el) => ({
        id: el.dataset.panelId ?? "",
      }),
    )
  }

  orientationValueChanged(): void {
    this.reconfigure()
  }
}
