/**
 * Hooks module exports
 */

// Query Builder
export { useQueryBuilder, useGridQuery } from "./useQueryBuilder";

// CRUD Operations
export { useCrud, useConfirm } from "./useCrud";

// Grid State Management
export { useGridState } from "./useGridState";

// Mutations
export { useSave, useDelete, isApiError, getFieldError } from "./useMutation";

// Lookup / Autocomplete
export { 
  useLookup, 
  useCascadingLookup,
  type LookupItem,
  type UseLookupOptions,
  type UseLookupReturn,
  type CascadingLookupConfig,
} from "./useLookup";

// Page Params
export {
  usePageParams,
  useFormMode,
  type PageParamsOptions,
  type UsePageParamsReturn,
  type FormMode,
  type UseFormModeReturn,
} from "./usePageParams";
