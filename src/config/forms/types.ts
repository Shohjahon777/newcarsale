/**
 * Form Configuration Types
 * 
 * Extended types to support different page types and custom logic.
 */

import type { ReactNode, ComponentType } from 'react';
import type { GridSchema } from '@/types';

// ============================================================================
// Status Configuration (Context-Specific)
// ============================================================================

/**
 * Status configuration - can be different per form/context
 * 
 * Example: 'A' means "Active" in dealer_list but "Archived" in order_list
 */
export interface StatusConfig {
  [code: string]: {
    label: string;
    labelEn?: string;
    labelUz?: string;
    bg: string;
    text: string;
  };
}

/**
 * Common status presets that can be used or overridden
 */
export const STATUS_PRESETS = {
  // Default statuses (can override per form)
  default: {
    'A': { label: 'Активен', labelEn: 'Active', labelUz: 'Faol', bg: 'bg-green-500/10', text: 'text-green-400' },
    'D': { label: 'Удален', labelEn: 'Deleted', labelUz: 'O\'chirilgan', bg: 'bg-gray-500/10', text: 'text-gray-400' },
    'B': { label: 'Заблокирован', labelEn: 'Blocked', labelUz: 'Bloklangan', bg: 'bg-yellow-500/10', text: 'text-yellow-400' },
    'N': { label: 'Новый', labelEn: 'New', labelUz: 'Yangi', bg: 'bg-blue-500/10', text: 'text-blue-400' },
  },
  
  // Order statuses
  orderStatus: {
    'D': { label: 'Черновик', labelEn: 'Draft', labelUz: 'Qoralama', bg: 'bg-gray-500/10', text: 'text-gray-400' },
    'N': { label: 'Новый', labelEn: 'New', labelUz: 'Yangi', bg: 'bg-blue-500/10', text: 'text-blue-400' },
    'Q': { label: 'В очереди', labelEn: 'Queued', labelUz: 'Navbatda', bg: 'bg-cyan-500/10', text: 'text-cyan-400' },
    'P': { label: 'Запланирован', labelEn: 'Planned', labelUz: 'Rejalashtirilgan', bg: 'bg-purple-500/10', text: 'text-purple-400' },
    'W': { label: 'Ожидание', labelEn: 'Waiting', labelUz: 'Kutilmoqda', bg: 'bg-yellow-500/10', text: 'text-yellow-400' },
    'B': { label: 'Привязка', labelEn: 'Binding', labelUz: 'Bog\'lanmoqda', bg: 'bg-orange-500/10', text: 'text-orange-400' },
    'C': { label: 'Завершен', labelEn: 'Completed', labelUz: 'Tugallangan', bg: 'bg-green-500/10', text: 'text-green-400' },
    'A': { label: 'Архив', labelEn: 'Archived', labelUz: 'Arxivlangan', bg: 'bg-slate-500/10', text: 'text-slate-400' },
    'R': { label: 'Резерв', labelEn: 'Reserved', labelUz: 'Zaxira', bg: 'bg-indigo-500/10', text: 'text-indigo-400' },
  },
  
  // History order statuses (different meaning for same codes)
  historyOrderStatus: {
    'A': { label: 'Архив', labelEn: 'Archived', labelUz: 'Arxivlangan', bg: 'bg-slate-500/10', text: 'text-slate-400' },
    'C': { label: 'Отменен', labelEn: 'Cancelled', labelUz: 'Bekor qilingan', bg: 'bg-red-500/10', text: 'text-red-400' },
  },
} as const;

// ============================================================================
// Page Types
// ============================================================================

export type PageType = 'list' | 'edit' | 'view' | 'audit' | 'dashboard' | 'custom';

// ============================================================================
// Form Page Config (for edit/create pages like order.html)
// ============================================================================

/**
 * Lookup query definition (replaces page.query in Biruni)
 */
export interface LookupQueryDef {
  name: string;
  endpoint: string;
  columns: string[];
  searchFields: string[];
  sortBy?: string[];
  limit?: number;
  /** Dynamic params that depend on other field values */
  paramsDeps?: string[];
}

/**
 * Field dependency definition (for cascading lookups)
 */
export interface FieldDependency {
  /** Field that this depends on */
  dependsOn: string;
  /** How to handle when parent changes */
  onParentChange: 'clear' | 'reload' | 'custom';
  /** Query param to set from parent value */
  paramKey?: string;
}

/**
 * Form field definition
 */
export interface FormFieldDef {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'lookup' | 'date' | 'datetime' | 'checkbox' | 'radio' | 'textarea' | 'custom';
  required?: boolean;
  readonly?: boolean | ((data: Record<string, unknown>) => boolean);
  
  /** For lookup fields */
  lookupQuery?: string;
  displayField?: string;
  valueField?: string;
  
  /** For select/radio fields */
  options?: { value: unknown; label: string }[];
  
  /** Dependencies on other fields */
  dependency?: FieldDependency;
  
  /** Validation function */
  validate?: (value: unknown, data: Record<string, unknown>) => string | null;
  
  /** Custom render function */
  render?: ComponentType<{ value: unknown; onChange: (v: unknown) => void; data: Record<string, unknown> }>;
}

/**
 * Form section (group of fields)
 */
export interface FormSection {
  id: string;
  title: string;
  collapsible?: boolean;
  fields: FormFieldDef[];
}

/**
 * Configuration for edit/create form pages
 */
export interface FormPageConfig<T = Record<string, unknown>> {
  /** Form identifier */
  name: string;
  
  /** Page type */
  pageType: 'edit' | 'view';
  
  /** API endpoint for CRUD */
  apiPath: string;
  
  /** Lookup queries used by this form */
  lookupQueries?: LookupQueryDef[];
  
  /** Form sections */
  sections?: FormSection[];
  
  /** Flat field list (alternative to sections) */
  fields?: FormFieldDef[];
  
  /** Custom status configuration */
  statusConfig?: StatusConfig;
  
  /** 
   * Custom hook path - path to a hook that provides custom logic
   * e.g., 'ap/useOrderForm' -> import from '@/hooks/forms/ap/useOrderForm'
   */
  customHook?: string;
  
  /**
   * Custom component path - path to a custom page component
   * e.g., 'ap/OrderForm' -> import from '@/components/forms/ap/OrderForm'
   */
  customComponent?: string;
  
  /** Validation rules */
  validationRules?: Record<string, (value: unknown, data: T) => string | null>;
  
  /** Before save hook */
  beforeSave?: (data: T) => T | Promise<T>;
  
  /** After save hook */
  afterSave?: (result: unknown, data: T) => void | Promise<void>;
}

// ============================================================================
// Combined Page Config
// ============================================================================

/**
 * Complete page configuration - can be a list (GridSchema) or form (FormPageConfig)
 */
export type PageConfig<T = unknown> = 
  | (GridSchema<T> & { pageType?: 'list' })
  | FormPageConfig<T>
  | { pageType: 'custom'; component: ComponentType<{ params?: Record<string, string> }> };

// ============================================================================
// Module Registry Types
// ============================================================================

export interface ModuleConfig {
  /** Module identifier (e.g., 'ap', 'core') */
  id: string;
  
  /** Module name for display */
  name: string;
  
  /** Default status config for this module */
  defaultStatusConfig?: StatusConfig;
  
  /** Pages in this module */
  pages: Record<string, PageConfig>;
}
