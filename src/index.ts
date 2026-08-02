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
 * `zigzag-` so they never collide with an app's own controllers.
 */
export const controllers: Record<string, ControllerConstructor> = {
  "zigzag-accordion": AccordionController,
  "zigzag-angle-slider": AngleSliderController,
  "zigzag-avatar": AvatarController,
  "zigzag-carousel": CarouselController,
  "zigzag-checkbox": CheckboxController,
  "zigzag-clipboard": ClipboardController,
  "zigzag-collapsible": CollapsibleController,
  "zigzag-color-picker": ColorPickerController,
  "zigzag-combobox": ComboboxController,
  "zigzag-date-picker": DatePickerController,
  "zigzag-dialog": DialogController,
  "zigzag-editable": EditableController,
  "zigzag-file-upload": FileUploadController,
  "zigzag-hover-card": HoverCardController,
  "zigzag-menu": MenuController,
  "zigzag-number-input": NumberInputController,
  "zigzag-pagination": PaginationController,
  "zigzag-pin-input": PinInputController,
  "zigzag-popover": PopoverController,
  "zigzag-progress": ProgressController,
  "zigzag-qr-code": QrCodeController,
  "zigzag-radio-group": RadioGroupController,
  "zigzag-rating-group": RatingGroupController,
  "zigzag-select": SelectController,
  "zigzag-signature-pad": SignaturePadController,
  "zigzag-slider": SliderController,
  "zigzag-splitter": SplitterController,
  "zigzag-switch": SwitchController,
  "zigzag-tabs": TabsController,
  "zigzag-tags-input": TagsInputController,
  "zigzag-time-picker": TimePickerController,
  "zigzag-timer": TimerController,
  "zigzag-toast": ToastController,
  "zigzag-toggle-group": ToggleGroupController,
  "zigzag-tooltip": TooltipController,
  "zigzag-tour": TourController,
  "zigzag-tree-view": TreeViewController,
}

/**
 * Register every Zigzag controller on a Stimulus application.
 *
 * ```js
 * import { Application } from "@hotwired/stimulus"
 * import { registerZigzag } from "zigzag"
 *
 * const application = Application.start()
 * registerZigzag(application)
 * ```
 *
 * Prefer registering only what you use to keep bundles small:
 *
 * ```js
 * import { MenuController } from "zigzag"
 * application.register("zigzag-menu", MenuController)
 * ```
 */
export function registerZigzag(application: Application): void {
  for (const [identifier, controller] of Object.entries(controllers)) {
    application.register(identifier, controller)
  }
}
