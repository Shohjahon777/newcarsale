/**
 * Form Components
 * 
 * Reusable form field components that integrate with react-hook-form.
 * Each component handles validation, error display, and accessibility.
 * 
 * Biruni Directive Mappings:
 * - b-input (text)      → FormInput
 * - b-input (lookup)    → FormLookup
 * - b-input-multiple    → FormMultiSelect
 * - b-date-picker       → FormDatePicker
 * - b-editor            → FormRichTextEditor
 * - ngf-select          → FormFileUpload
 */

export { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from './FormField';
export { FormInput } from './FormInput';
export { FormSelect } from './FormSelect';
export { FormLookup } from './FormLookup';
export type { FormLookupProps } from './FormLookup';
export { FormMultiSelect } from './FormMultiSelect';
export type { FormMultiSelectProps } from './FormMultiSelect';
export { FormDatePicker } from './FormDatePicker';
export { FormTextarea } from './FormTextarea';
export { FormCheckbox } from './FormCheckbox';
export { FormRadioGroup } from './FormRadioGroup';
export { FormSwitch } from './FormSwitch';
export { FormNumber } from './FormNumber';
export { FormFileUpload } from './FormFileUpload';
export { FormRichTextEditor } from './FormRichTextEditor';
export type { FormRichTextEditorProps, ToolbarConfig } from './FormRichTextEditor';
