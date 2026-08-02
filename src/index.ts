import type { Application, ControllerConstructor } from "@hotwired/stimulus"
import { AccordionController } from "./controllers/accordion_controller"
import { AngleSliderController } from "./controllers/angle_slider_controller"
import { AvatarController } from "./controllers/avatar_controller"
import { CarouselController } from "./controllers/carousel_controller"
import { CheckboxController } from "./controllers/checkbox_controller"
import { ClipboardController } from "./controllers/clipboard_controller"
import { CollapsibleController } from "./controllers/collapsible_controller"
import { ColorPickerController } from "./controllers/color_picker_controller"
import { ComboboxController } from "./controllers/combobox_controller"
import { DatePickerController } from "./controllers/date_picker_controller"
import { DialogController } from "./controllers/dialog_controller"
import { EditableController } from "./controllers/editable_controller"
import { FileUploadController } from "./controllers/file_upload_controller"
import { HoverCardController } from "./controllers/hover_card_controller"
import { MenuController } from "./controllers/menu_controller"
import { NumberInputController } from "./controllers/number_input_controller"
import { PaginationController } from "./controllers/pagination_controller"
import { PinInputController } from "./controllers/pin_input_controller"
import { PopoverController } from "./controllers/popover_controller"
import { ProgressController } from "./controllers/progress_controller"
import { QrCodeController } from "./controllers/qr_code_controller"
import { RadioGroupController } from "./controllers/radio_group_controller"
import { RatingGroupController } from "./controllers/rating_group_controller"
import { SelectController } from "./controllers/select_controller"
import { SignaturePadController } from "./controllers/signature_pad_controller"
import { SliderController } from "./controllers/slider_controller"
import { SplitterController } from "./controllers/splitter_controller"
import { SwitchController } from "./controllers/switch_controller"
import { TabsController } from "./controllers/tabs_controller"
import { TourController } from "./controllers/tour_controller"
import { TreeViewController } from "./controllers/tree_view_controller"
import { TagsInputController } from "./controllers/tags_input_controller"
import { TimePickerController } from "./controllers/time_picker_controller"
import { TimerController } from "./controllers/timer_controller"
import { ToastController } from "./controllers/toast_controller"
import { ToggleGroupController } from "./controllers/toggle_group_controller"
import { TooltipController } from "./controllers/tooltip_controller"

// Base + types, for building your own components on top of Zag machines.
export {
  ZagController,
  type PartConfig,
  type PartsMap,
  type PartProps,
  type ConnectFn,
  type ZagApi,
} from "./zag_controller"

// Components
export {
  AccordionController,
  AngleSliderController,
  AvatarController,
  CarouselController,
  CheckboxController,
  ClipboardController,
  CollapsibleController,
  ColorPickerController,
  ComboboxController,
  DatePickerController,
  DialogController,
  EditableController,
  FileUploadController,
  HoverCardController,
  MenuController,
  NumberInputController,
  PaginationController,
  PinInputController,
  PopoverController,
  ProgressController,
  QrCodeController,
  RadioGroupController,
  RatingGroupController,
  SelectController,
  SignaturePadController,
  SliderController,
  SplitterController,
  SwitchController,
  TabsController,
  TagsInputController,
  TimePickerController,
  TimerController,
  ToastController,
  ToggleGroupController,
  TooltipController,
  TourController,
  TreeViewController,
}

/**
 * The default identifier → controller map. Identifiers are namespaced with
 * `zag-` so they never collide with an app's own controllers.
 */
export const controllers: Record<string, ControllerConstructor> = {
  "zag-accordion": AccordionController,
  "zag-angle-slider": AngleSliderController,
  "zag-avatar": AvatarController,
  "zag-carousel": CarouselController,
  "zag-checkbox": CheckboxController,
  "zag-clipboard": ClipboardController,
  "zag-collapsible": CollapsibleController,
  "zag-color-picker": ColorPickerController,
  "zag-combobox": ComboboxController,
  "zag-date-picker": DatePickerController,
  "zag-dialog": DialogController,
  "zag-editable": EditableController,
  "zag-file-upload": FileUploadController,
  "zag-hover-card": HoverCardController,
  "zag-menu": MenuController,
  "zag-number-input": NumberInputController,
  "zag-pagination": PaginationController,
  "zag-pin-input": PinInputController,
  "zag-popover": PopoverController,
  "zag-progress": ProgressController,
  "zag-qr-code": QrCodeController,
  "zag-radio-group": RadioGroupController,
  "zag-rating-group": RatingGroupController,
  "zag-select": SelectController,
  "zag-signature-pad": SignaturePadController,
  "zag-slider": SliderController,
  "zag-splitter": SplitterController,
  "zag-switch": SwitchController,
  "zag-tabs": TabsController,
  "zag-tags-input": TagsInputController,
  "zag-time-picker": TimePickerController,
  "zag-timer": TimerController,
  "zag-toast": ToastController,
  "zag-toggle-group": ToggleGroupController,
  "zag-tooltip": TooltipController,
  "zag-tour": TourController,
  "zag-tree-view": TreeViewController,
}

/**
 * Register every stimulus-zag controller on a Stimulus application.
 *
 * ```js
 * import { Application } from "@hotwired/stimulus"
 * import { registerStimulusZag } from "stimulus-zag"
 *
 * const application = Application.start()
 * registerStimulusZag(application)
 * ```
 *
 * Prefer registering only what you use to keep bundles small — see {@link register}.
 */
export function registerStimulusZag(application: Application): void {
  for (const [identifier, controller] of Object.entries(controllers)) {
    application.register(identifier, controller)
  }
}

/** A controller class that carries its own Stimulus identifier. */
export type IdentifiedController = ControllerConstructor & { identifier: string }

/**
 * Register a chosen set of controllers by their built-in identifiers.
 *
 * Every stimulus-zag controller exposes a `static identifier` (`zag-menu`,
 * `zag-dialog`, …), so you register it without repeating the string. Because
 * this only references the controllers you pass — and the package is marked
 * side-effect-free — a bundler (esbuild, Vite, Webpack) tree-shakes away every
 * component you don't import. Reach for this over {@link registerStimulusZag}
 * when you bundle your JavaScript and care about size.
 *
 * ```js
 * import { Application } from "@hotwired/stimulus"
 * import { register, MenuController, DialogController } from "stimulus-zag"
 *
 * const application = Application.start()
 * register(application, MenuController, DialogController)
 * ```
 */
export function register(application: Application, ...controllers: IdentifiedController[]): void {
  for (const controller of controllers) {
    application.register(controller.identifier, controller)
  }
}
