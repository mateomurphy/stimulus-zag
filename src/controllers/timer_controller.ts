import * as timer from "@zag-js/timer"
import { ZagController, type PartsMap } from "../zag_controller"

type TimerApi = timer.Api

/**
 * Headless timer / countdown.
 *
 * Time segments carry `data-type` (`days`/`hours`/`minutes`/`seconds`); action
 * triggers carry `data-action` (`start`/`pause`/`resume`/`reset`).
 *
 * A countdown runs from `start-ms` down to `target-ms` (0 by default), so a
 * one-minute countdown sets `start-ms`, not `target-ms` — leave `start-ms` at 0
 * and it has already reached its target and completes on the first tick.
 *
 * ```html
 * <div data-controller="zag-timer" data-part="root"
 *      data-zag-timer-start-ms-value="60000"
 *      data-zag-timer-countdown-value="true">
 *   <div data-part="area">
 *     <div data-part="item" data-type="minutes"><span data-part="item-value"></span></div>
 *     <span data-part="separator">:</span>
 *     <div data-part="item" data-type="seconds"><span data-part="item-value"></span></div>
 *   </div>
 *   <div data-part="control">
 *     <button data-part="action-trigger" data-action="start">Start</button>
 *     <button data-part="action-trigger" data-action="reset">Reset</button>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-timer:tick` and `zag-timer:complete`.
 */
export class TimerController extends ZagController<TimerApi> {
  static identifier = "zag-timer"

  static values = {
    startMs: { type: Number, default: 0 },
    targetMs: { type: Number, default: 0 },
    countdown: { type: Boolean, default: false },
    interval: { type: Number, default: 1000 },
    autoStart: { type: Boolean, default: false },
  }

  declare readonly startMsValue: number
  declare readonly targetMsValue: number
  declare readonly countdownValue: boolean
  declare readonly intervalValue: number
  declare readonly autoStartValue: boolean

  static parts: PartsMap<TimerApi> = {
    root: (api) => api.getRootProps(),
    area: (api) => api.getAreaProps(),
    control: (api) => api.getControlProps(),
    separator: (api) => api.getSeparatorProps(),
    item: { each: (api, el) => api.getItemProps({ type: el.dataset.type as timer.TimePart }) },
    itemValue: {
      each: (api, el) => {
        const type = closestType(el)
        el.textContent = String(api.formattedTime[type] ?? "")
        return api.getItemValueProps({ type })
      },
    },
    itemLabel: { each: (api, el) => api.getItemLabelProps({ type: closestType(el) }) },
    actionTrigger: {
      each: (api, el) =>
        api.getActionTriggerProps({ action: el.dataset.action as timer.TimerAction }),
    },
  }

  protected machine: timer.Machine = timer.machine
  protected connectApi = timer.connect

  protected get machineProps() {
    return {
      countdown: this.countdownValue,
      interval: this.intervalValue,
      autoStart: this.autoStartValue,
      ...(this.startMsValue ? { startMs: this.startMsValue } : {}),
      ...(this.targetMsValue ? { targetMs: this.targetMsValue } : {}),
      onTick: (details: { value: number; formattedTime: unknown }) => {
        this.dispatch("tick", { detail: details })
      },
      onComplete: () => {
        this.dispatch("complete")
      },
    }
  }

  get running(): boolean {
    return this.api?.running ?? false
  }

  start(): void {
    this.api?.start()
  }

  pause(): void {
    this.api?.pause()
  }

  resume(): void {
    this.api?.resume()
  }

  reset(): void {
    this.api?.reset()
  }

  countdownValueChanged(): void {
    this.reconfigure()
  }

  targetMsValueChanged(): void {
    this.reconfigure()
  }
}

/** The time part for an item child (from the closest `item`'s `data-type`). */
function closestType(element: HTMLElement): timer.TimePart {
  const item = element.matches('[data-part="item"]')
    ? element
    : element.closest<HTMLElement>('[data-part="item"]')
  return (item?.dataset.type ?? element.dataset.type ?? "seconds") as timer.TimePart
}
