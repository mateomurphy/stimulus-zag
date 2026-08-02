import { Application } from "@hotwired/stimulus"
import { registerStimulusZag } from "stimulus-zag"

let application: Application | undefined

/**
 * Start a single Stimulus application for the whole docs site.
 *
 * Stimulus observes the document for `data-controller` elements and connects
 * them as they appear, so it keeps working across VitePress's client-side page
 * navigations — the live demos in each page connect automatically once mounted.
 * Runs on the client only (guarded by the caller).
 */
export function startStimulus(): void {
  if (application) return
  application = Application.start()
  registerStimulusZag(application)
  wireImperativeDemos()
}

/**
 * The toast and tour demos are imperative — they're driven by events rather
 * than pure markup. Delegate clicks from their demo buttons (marked with
 * `data-demo-*`) to the nearest region so those demos are interactive too.
 */
function wireImperativeDemos(): void {
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement

    const toastBtn = target.closest<HTMLElement>("[data-demo-toast]")
    if (toastBtn) {
      const region = document.querySelector('[data-controller~="zag-toast"]')
      region?.dispatchEvent(
        new CustomEvent("zag-toast:create", {
          detail: {
            type: toastBtn.dataset.demoToast || "info",
            title: toastBtn.dataset.title,
            description: toastBtn.dataset.description,
          },
        }),
      )
      return
    }

    if (target.closest("[data-demo-tour-start]")) {
      document
        .querySelector('[data-controller~="zag-tour"]')
        ?.dispatchEvent(new CustomEvent("zag-tour:start"))
    }
  })
}
