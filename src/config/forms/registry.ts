/**
 * Form Registry
 * 
 * Central registry that combines all module form configurations.
 * This replaces the monolithic generated-forms.tsx approach.
 * 
 * Structure:
 * - Each module has its own folder (ap/, core/, prt/)
 * - Each form has its own file (dealer_list.ts, color_list.ts)
 * - Module index.ts exports a forms map
 * - This registry merges all module forms
 */

import type { GridSchema } from '@/types';

// Import module form registries
import { apForms } from './ap';
import { coreForms } from './core';
import { prtForms } from './prt';

// ============================================================================
// Build Full Registry
// ============================================================================

/**
 * Builds the full form registry from module forms.
 * Keys are full paths like 'ap/dealer_list', 'core/md/user_list'
 */
function buildRegistry(): Record<string, GridSchema<unknown>> {
  const registry: Record<string, GridSchema<unknown>> = {};
  
  // AP module forms
  Object.entries(apForms).forEach(([formPath, config]) => {
    registry[`ap/${formPath}`] = config;
  });
  
  // Core module forms (already have nested paths like md/user_list)
  Object.entries(coreForms).forEach(([formPath, config]) => {
    registry[`core/${formPath}`] = config;
  });
  
  // PRT module forms
  Object.entries(prtForms).forEach(([formPath, config]) => {
    registry[`prt/${formPath}`] = config;
  });
  
  return registry;
}

/**
 * Combined Form Registry
 * 
 * All form configurations indexed by their full path.
 * Manual configurations are defined in their module files.
 */
export const FORM_REGISTRY: Record<string, GridSchema<unknown>> = buildRegistry();

// ============================================================================
// Registry API
// ============================================================================

/**
 * Get form configuration by path
 * 
 * @param path - Full form path (e.g., 'ap/dealer_list', 'core/md/user_list')
 * @returns GridSchema if found, null otherwise
 */
export function getFormConfig<T = unknown>(path: string): GridSchema<T> | null {
  return (FORM_REGISTRY[path] as GridSchema<T>) || null;
}

/**
 * Check if a form exists in the registry
 */
export function hasFormConfig(path: string): boolean {
  return path in FORM_REGISTRY;
}

/**
 * Get all registered form paths
 */
export function getRegisteredForms(): string[] {
  return Object.keys(FORM_REGISTRY);
}

/**
 * Get form paths grouped by module
 */
export function getFormsByModule(): Record<string, string[]> {
  const forms = getRegisteredForms();
  const grouped: Record<string, string[]> = {};
  
  forms.forEach(path => {
    const [module] = path.split('/');
    if (!grouped[module]) grouped[module] = [];
    grouped[module].push(path);
  });
  
  return grouped;
}

/**
 * Get all forms for a specific module
 */
export function getModuleForms(module: string): string[] {
  return getRegisteredForms().filter(path => path.startsWith(`${module}/`));
}
