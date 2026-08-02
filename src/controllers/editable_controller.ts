import * as editable from "@zag-js/editable"
import { ZagController, type PartsMap } from "../zag_controller"

type EditableApi = editable.Api

/**
 * Headless inline-editable text.
 *
 * ```html
 * <div data-controller="zag-editable" data-part="root"
 *      data-zag-editable-value-value="Ada Lovelace">
 *   <label data-part="label">Name</label>
 *   <div data-part="area">
 *     <span data-part="preview"></span>
 *     <input data-part="input" />
 *   </div>
 *   <div data-part="control">
 *     <button data-part="edit-trigger">Edit</button>
 *     <button data-part="submit-trigger">Save</button>
 *     <button data-part="cancel-trigger">Cancel</button>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-editable:change` while editing and `zag-editable:commit`
 * when a value is committed — both with `detail` `{ value }`.
 */
export class EditableController extends ZagController<EditableApi> {
  static identifier = "zag-editable"

  static values = {
    value: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    activationMode: { type: String, default: "click" },
    submitMode: { type: String, default: "both" },
    disabled: { type: Boolean, default: false },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    selectOnFocus: { type: Boolean, default: true },
    maxLength: { type: Number, default: 0 },
    name: { type: String, default: "" },
  }

  declare readonly valueValue: string
  declare readonly placeholderValue: string
  declare readonly activationModeValue: string
  declare readonly submitModeValue: string
  declare readonly disabledValue: boolean
  declare readonly readOnlyValue: boolean
  declare readonly requiredValue: boolean
  declare readonly selectOnFocusValue: boolean
  declare readonly maxLengthValue: number
  declare readonly nameValue: string

  static parts: PartsMap<EditableApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    area: (api) => api.getAreaProps(),
    preview: (api) => api.getPreviewProps(),
    input: (api) => api.getInputProps(),
    control: (api) => api.getControlProps(),
    editTrigger: (api) => api.getEditTriggerProps(),
    submitTrigger: (api) => api.getSubmitTriggerProps(),
    cancelTrigger: (api) => api.getCancelTriggerProps(),
  }

  protected machine: editable.Machine = editable.machine
  protected connectApi = editable.connect

  protected get machineProps() {
    return {
      placeholder: this.placeholderValue,
      activationMode: this.activationModeValue as editable.Props["activationMode"],
      submitMode: this.submitModeValue as editable.Props["submitMode"],
      disabled: this.disabledValue,
      readOnly: this.readOnlyValue,
      required: this.requiredValue,
      selectOnFocus: this.selectOnFocusValue,
      defaultValue: this.valueValue,
      ...(this.maxLengthValue ? { maxLength: this.maxLengthValue } : {}),
      ...(this.nameValue ? { name: this.nameValue } : {}),
      onValueChange: (details: editable.ValueChangeDetails) => {
        this.dispatch("change", { detail: details })
      },
      onValueCommit: (details: editable.ValueChangeDetails) => {
        this.dispatch("commit", { detail: details })
      },
    }
  }

  /** The committed value. */
  get value(): string {
    return this.api?.value ?? ""
  }

  /** Whether the field is currently in edit mode. */
  get editing(): boolean {
    return this.api?.editing ?? false
  }

  setValue(value: string): void {
    this.api?.setValue(value)
  }

  edit(): void {
    this.api?.edit()
  }

  submit(): void {
    this.api?.submit()
  }

  cancel(): void {
    this.api?.cancel()
  }

  activationModeValueChanged(): void {
    this.reconfigure()
  }

  submitModeValueChanged(): void {
    this.reconfigure()
  }

  disabledValueChanged(): void {
    this.reconfigure()
  }

  readOnlyValueChanged(): void {
    this.reconfigure()
  }
}
