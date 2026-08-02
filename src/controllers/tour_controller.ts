import * as tour from "@zag-js/tour"
import { ZagController, type PartsMap } from "../zag_controller"

type TourApi = tour.Api
interface StepConfig {
  id: string
  target?: string
  title?: string
  description?: string
  placement?: string
}

/**
 * Headless product tour / onboarding walkthrough.
 *
 * Steps are configured as JSON (each with a CSS `target` selector); stimulus-zag
 * positions a single reused content popover over each target in turn.
 *
 * ```html
 * <div data-controller="zag-tour"
 *      data-zag-tour-steps-value='[
 *        {"id":"s1","target":"#save","title":"Save","description":"Save your work here."},
 *        {"id":"s2","target":"#share","title":"Share","description":"Share with your team."}
 *      ]'>
 *   <div data-part="backdrop"></div>
 *   <div data-part="spotlight"></div>
 *   <div data-part="positioner" class="[--tour-z-index:50]">
 *     <div data-part="content">
 *       <p data-part="title"></p>
 *       <p data-part="description"></p>
 *       <p data-part="progress-text"></p>
 *       <button data-part="action-trigger" data-action="prev">Back</button>
 *       <button data-part="action-trigger" data-action="next">Next</button>
 *       <button data-part="close-trigger">×</button>
 *     </div>
 *   </div>
 * </div>
 * ```
 *
 * Start it with the controller's `start()` (e.g. via a Stimulus outlet or the
 * `zag-tour:start` event). Emits `zag-tour:status-change`.
 */
export class TourController extends ZagController<TourApi> {
  static identifier = "zag-tour"

  static values = {
    steps: { type: Array, default: [] as StepConfig[] },
    closeOnEscape: { type: Boolean, default: true },
    closeOnInteractOutside: { type: Boolean, default: false },
    preventInteraction: { type: Boolean, default: false },
  }

  declare readonly stepsValue: StepConfig[]
  declare readonly closeOnEscapeValue: boolean
  declare readonly closeOnInteractOutsideValue: boolean
  declare readonly preventInteractionValue: boolean

  private startHandler = () => this.start()

  static parts: PartsMap<TourApi> = {
    backdrop: (api) => api.getBackdropProps(),
    spotlight: (api) => api.getSpotlightProps(),
    positioner: (api) => api.getPositionerProps(),
    content: (api) => api.getContentProps(),
    title: (api) => api.getTitleProps(),
    description: (api) => api.getDescriptionProps(),
    progressText: (api) => api.getProgressTextProps(),
    arrow: (api) => api.getArrowProps(),
    arrowTip: (api) => api.getArrowTipProps(),
    closeTrigger: (api) => api.getCloseTriggerProps(),
    actionTrigger: {
      each: (api, el) =>
        api.getActionTriggerProps({
          action: { label: el.textContent ?? "", action: (el.dataset.action ?? "next") as any },
        }),
    },
  }

  protected machine: tour.Machine = tour.machine
  protected connectApi = tour.connect

  connect(): void {
    super.connect()
    this.element.addEventListener("zag-tour:start", this.startHandler)
  }

  disconnect(): void {
    this.element.removeEventListener("zag-tour:start", this.startHandler)
    super.disconnect()
  }

  protected get machineProps() {
    return {
      steps: this.stepsValue.map((step) => ({
        id: step.id,
        title: step.title,
        description: step.description,
        ...(step.placement ? { placement: step.placement } : {}),
        ...(step.target ? { target: () => document.querySelector<HTMLElement>(step.target!) } : {}),
      })),
      closeOnEscape: this.closeOnEscapeValue,
      closeOnInteractOutside: this.closeOnInteractOutsideValue,
      preventInteraction: this.preventInteractionValue,
      onStatusChange: (details: tour.StatusChangeDetails) => {
        this.dispatch("status-change", { detail: details })
      },
      onStepChange: (details: tour.StepChangeDetails) => {
        this.dispatch("step-change", { detail: details })
      },
    }
  }

  /** Set the current step's title/description text into the reused content. */
  protected prepare(api: TourApi): void {
    const step = api.step
    if (!step) return
    const title = this.element.querySelector('[data-part="title"]')
    if (title) title.textContent = String(step.title ?? "")
    const description = this.element.querySelector('[data-part="description"]')
    if (description) description.textContent = String(step.description ?? "")
  }

  // ── Programmatic control ────────────────────────────────────────────────

  start(id?: string): void {
    this.api?.start(id)
  }

  next(): void {
    this.api?.next()
  }

  prev(): void {
    this.api?.prev()
  }

  get open(): boolean {
    return this.api?.open ?? false
  }

  get stepId(): string | null {
    return this.api?.step?.id ?? null
  }

  stepsValueChanged(): void {
    this.reconfigure()
  }
}
