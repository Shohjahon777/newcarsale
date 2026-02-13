/**
 * Form Hooks Index
 * 
 * Custom hooks for complex form pages.
 * Each module has its own subfolder with form-specific hooks.
 */

// Base hook
export { useFormLogic } from './useFormLogic';
export type { UseFormLogicOptions, FormState, LookupConfig, FormLogicReturn } from './useFormLogic';

// AP module forms
export { useOrderForm, ORDER_STATES, HISTORY_ORDER_STATES } from './ap/useOrderForm';
export type { OrderData, OrderQuery, AddOption, UseOrderFormOptions, OrderFormReturn } from './ap/useOrderForm';
