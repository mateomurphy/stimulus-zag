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
}
