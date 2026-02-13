/**
 * Hooks module exports
 */

// Query Builder
export { useQueryBuilder, useGridQuery } from "./useQueryBuilder";

// CRUD Operations
export { useCrud, useConfirm } from "./useCrud";

// Grid State Management
export { useGridState } from "./useGridState";

// Grid Persistence (localStorage)
export {
  useGridPersistence,
  getAllPersistedGridKeys,
  clearAllPersistedGridStates,
  exportAllGridStates,
  type PersistedGridState,
  type UseGridPersistenceResult,
} from "./useGridPersistence";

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

// Form Interface (Permissions)
export {
  useFormInterface,
  createDemoFormInterface,
  DEMO_CRUD_ACTIONS,
  type FormAction,
  type FormInterface,
  type FormActionHandler,
  type UseFormInterfaceResult,
} from "./useFormInterface";
