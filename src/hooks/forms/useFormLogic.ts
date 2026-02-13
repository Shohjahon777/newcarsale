/**
 * Base Form Logic Hook
 * 
 * Provides common form functionality that can be extended per-form.
 * This is the React equivalent of Biruni's page.ctrl pattern.
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useQueryBuilder } from '../useQueryBuilder';
import { apiClient } from '@/lib/api/client';

// ============================================================================
// Types
// ============================================================================

export interface LookupConfig {
  name: string;
  endpoint: string;
  columns: string[];
  searchFields: string[];
  sortBy?: string[];
  limit?: number;
}

export interface FormState<T = Record<string, unknown>> {
  data: T;
  query: Record<string, unknown>;
  isLoading: boolean;
  isSaving: boolean;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
}

export interface UseFormLogicOptions<T> {
  /** API path for this form */
  apiPath: string;
  
  /** Initial data (for edit mode) */
  initialData?: Partial<T>;
  
  /** Model data from fi.edit/fi.add response */
  model?: Record<string, unknown>;
  
  /** Lookup configurations */
  lookups?: LookupConfig[];
  
  /** Validation function */
  validate?: (data: T) => Record<string, string>;
  
  /** Transform data before save */
  beforeSave?: (data: T) => T | Promise<T>;
  
  /** Called after successful save */
  onSaveSuccess?: (result: unknown) => void;
  
  /** Called on save error */
  onSaveError?: (error: unknown) => void;
}

// ============================================================================
// Hook
// ============================================================================

export function useFormLogic<T extends object>(
  options: UseFormLogicOptions<T>
) {
  const {
    apiPath,
    initialData = {} as Partial<T>,
    model = {},
    lookups = [],
    validate,
    beforeSave,
    onSaveSuccess,
    onSaveError,
  } = options;

  // Form state (d in Biruni)
  const [data, setData] = useState<T>({ ...initialData } as T);
  
  // Query/view state (q in Biruni)
  const [query, setQuery] = useState<Record<string, unknown>>({ ...model });
  
  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // ============================================================================
  // Field Helpers (equivalent to scope.d.field = value)
  // ============================================================================

  const setField = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const setFields = useCallback((fields: Partial<T>) => {
    setData(prev => ({ ...prev, ...fields }));
  }, []);

  const setQueryField = useCallback((field: string, value: unknown) => {
    setQuery(prev => ({ ...prev, [field]: value }));
  }, []);

  const setQueryFields = useCallback((fields: Record<string, unknown>) => {
    setQuery(prev => ({ ...prev, ...fields }));
  }, []);

  // ============================================================================
  // Touch/Validation (equivalent to page.valid, page.untouch)
  // ============================================================================

  const touch = useCallback((field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const untouch = useCallback((field?: string) => {
    if (field) {
      setTouched(prev => ({ ...prev, [field]: false }));
    } else {
      setTouched({});
    }
  }, []);

  const isValid = useMemo(() => {
    if (!validate) return true;
    const validationErrors = validate(data);
    return Object.keys(validationErrors).length === 0;
  }, [data, validate]);

  const validateForm = useCallback(() => {
    if (!validate) return true;
    
    const validationErrors = validate(data);
    setErrors(validationErrors);
    
    // Touch all fields with errors
    const touchedFields = Object.keys(validationErrors).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(prev => ({ ...prev, ...touchedFields }));
    
    return Object.keys(validationErrors).length === 0;
  }, [data, validate]);

  // ============================================================================
  // API Operations (equivalent to fi.save, page.post)
  // ============================================================================

  const save = useCallback(async () => {
    if (!validateForm()) return null;

    setIsSaving(true);
    try {
      let saveData = { ...data };
      
      if (beforeSave) {
        saveData = await beforeSave(saveData);
      }

      const result = await apiClient.save(apiPath, saveData);
      
      onSaveSuccess?.(result);
      return result;
    } catch (error) {
      onSaveError?.(error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, [data, validateForm, beforeSave, apiPath, onSaveSuccess, onSaveError]);

  const post = useCallback(async <R = unknown>(
    action: string, 
    payload?: Record<string, unknown>
  ): Promise<R> => {
    const endpoint = action.startsWith('&') 
      ? `${apiPath}${action}` 
      : action;
    
    return apiClient.post<R>(endpoint, { d: payload });
  }, [apiPath]);

  // ============================================================================
  // Lookup Helpers
  // ============================================================================

  const createLookupQuery = useCallback((config: LookupConfig) => {
    return useQueryBuilder(config.endpoint, {
      columns: config.columns,
      searchFields: config.searchFields,
      defaultSort: config.sortBy,
      defaultLimit: config.limit || 10,
    });
  }, []);

  // ============================================================================
  // Return
  // ============================================================================

  return {
    // State
    data,
    query,
    isLoading,
    isSaving,
    errors,
    touched,
    isValid,

    // Data setters
    setField,
    setFields,
    setData,
    setQueryField,
    setQueryFields,
    setQuery,

    // Validation
    touch,
    untouch,
    validateForm,

    // API
    save,
    post,

    // Helpers
    createLookupQuery,
  };
}

export type FormLogicReturn<T extends object> = ReturnType<typeof useFormLogic<T>>;
