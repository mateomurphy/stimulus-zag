import * as avatar from "@zag-js/avatar"
import { ZagController, type PartsMap } from "../zag_controller"

type AvatarApi = avatar.Api

/**
 * Headless avatar — shows an image, falling back to initials/an icon while it
 * loads or if it fails.
 *
 * ```html
 * <div data-controller="zag-avatar" data-part="root" class="relative h-10 w-10">
 *   <img data-part="image" src="/avatars/ada.jpg" alt="Ada Lovelace"
 *        class="h-full w-full rounded-full object-cover" />
 *   <span data-part="fallback" class="grid h-full w-full place-items-center rounded-full bg-slate-200">AL</span>
 * </div>
 * ```
 *
 * Zag hides the fallback once the image loads and hides a broken image so the
 * fallback shows. Emits `zag-avatar:status` with `detail` `{ status }`
 * (`"loaded"` or `"error"`).
 */
export class AvatarController extends ZagController<AvatarApi> {
  static identifier = "zag-avatar"

  static parts: PartsMap<AvatarApi> = {
    root: (api) => api.getRootProps(),
    image: (api) => api.getImageProps(),
    fallback: (api) => api.getFallbackProps(),
  }

  protected machine: avatar.Machine = avatar.machine
  protected connectApi = avatar.connect

  protected get machineProps() {
    return {
      onStatusChange: (details: avatar.StatusChangeDetails) => {
        this.dispatch("status", { detail: details })
      },
    }
  }
}
