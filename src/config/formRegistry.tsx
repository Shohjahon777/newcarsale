/**
 * Form Registry
 * 
 * DEPRECATED: This file is kept for backward compatibility.
 * Use the new modular structure in src/config/forms/ instead.
 * 
 * New structure:
 *   src/config/forms/{module}/{formName}.ts  - Individual form configs
 *   src/config/forms/{module}/index.ts       - Module exports
 *   src/config/forms/registry.ts             - Central registry
 * 
 * Import from:
 *   import { getFormConfig, FORM_REGISTRY } from '@/config/forms';
 */

// Re-export everything from the new modular structure
export {
  FORM_REGISTRY,
  getFormConfig,
  hasFormConfig,
  getRegisteredForms,
  getFormsByModule,
} from './forms/registry';

// Re-export shared renderers for backward compatibility
export { renderStatusBadge } from './forms/shared';

// Re-export entity types from modules
export type { Dealer } from './forms/ap/dealer_list';
export type { Color } from './forms/ap/color_list';
export type { User } from './forms/core/user_list';
export type { Role } from './forms/core/role_list';
export type { Property } from './forms/prt/property_list';

// Re-export individual configs for backward compatibility
export { dealerListConfig } from './forms/ap/dealer_list';
export { colorListConfig } from './forms/ap/color_list';
export { userListConfig } from './forms/core/user_list';
export { roleListConfig } from './forms/core/role_list';
export { propertyListConfig } from './forms/prt/property_list';
