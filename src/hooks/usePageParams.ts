/**
 * usePageParams Hook
 * 
 * Provides type-safe access to page URL parameters.
 * Works with Next.js App Router and supports query params.
 */

'use client';

import { useParams, useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useMemo, useCallback } from 'react';

// ============================================================================
// Types
// ============================================================================

export interface PageParamsOptions {
  /** Parse numeric params automatically */
  parseNumbers?: boolean;
  
  /** Default values for missing params */
  defaults?: Record<string, unknown>;
}

export interface UsePageParamsReturn<T extends Record<string, unknown>> {
  /** Route params (e.g., /order/[id] -> { id: '123' }) */
  params: T;
  
  /** Query params (e.g., ?tab=details -> { tab: 'details' }) */
  query: Record<string, string | string[] | undefined>;
  
  /** Get a specific param with type casting */
  getParam: <V>(key: string, defaultValue?: V) => V;
  
  /** Get numeric param */
  getNumber: (key: string, defaultValue?: number) => number;
  
  /** Get boolean param */
  getBoolean: (key: string, defaultValue?: boolean) => boolean;
  
  /** Get array param */
  getArray: (key: string) => string[];
  
  /** Update query params */
  setQuery: (params: Record<string, string | number | boolean | null | undefined>) => void;
  
  /** Full path with query */
  fullPath: string;
  
  /** Is in edit mode (has ID param) */
  isEditMode: boolean;
  
  /** The ID param if exists */
  id: string | number | null;
}

// ============================================================================
// Hook Implementation
// ============================================================================

export function usePageParams<T extends Record<string, unknown> = Record<string, string>>(
  options: PageParamsOptions = {}
): UsePageParamsReturn<T> {
  const { parseNumbers = true, defaults = {} } = options;
  
  const routeParams = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Parse route params
  const params = useMemo(() => {
    const parsed: Record<string, unknown> = { ...defaults };
    
    if (routeParams) {
      Object.entries(routeParams).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          parsed[key] = value;
        } else if (value !== undefined) {
          // Try to parse as number
          if (parseNumbers && /^\d+$/.test(value)) {
            parsed[key] = parseInt(value, 10);
          } else {
            parsed[key] = value;
          }
        }
      });
    }
    
    return parsed as T;
  }, [routeParams, parseNumbers, defaults]);

  // Parse query params
  const query = useMemo(() => {
    const parsed: Record<string, string | string[] | undefined> = {};
    
    searchParams.forEach((value, key) => {
      const existing = parsed[key];
      if (existing !== undefined) {
        // Convert to array if multiple values
        parsed[key] = Array.isArray(existing) 
          ? [...existing, value] 
          : [existing, value];
      } else {
        parsed[key] = value;
      }
    });
    
    return parsed;
  }, [searchParams]);

  // Get param with default
  const getParam = useCallback(<V>(key: string, defaultValue?: V): V => {
    // Check route params first
    if (key in params) {
      return params[key as keyof T] as unknown as V;
    }
    
    // Then check query params
    const queryValue = query[key];
    if (queryValue !== undefined) {
      return queryValue as unknown as V;
    }
    
    return defaultValue as V;
  }, [params, query]);

  // Get numeric param
  const getNumber = useCallback((key: string, defaultValue = 0): number => {
    const value = getParam<string | number>(key);
    
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const parsed = parseFloat(value);
      return isNaN(parsed) ? defaultValue : parsed;
    }
    
    return defaultValue;
  }, [getParam]);

  // Get boolean param
  const getBoolean = useCallback((key: string, defaultValue = false): boolean => {
    const value = getParam<string | boolean>(key);
    
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      return value === 'true' || value === '1';
    }
    
    return defaultValue;
  }, [getParam]);

  // Get array param
  const getArray = useCallback((key: string): string[] => {
    const value = query[key];
    
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') return [value];
    
    return [];
  }, [query]);

  // Update query params
  const setQuery = useCallback((
    newParams: Record<string, string | number | boolean | null | undefined>
  ) => {
    const current = new URLSearchParams(searchParams.toString());
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        current.delete(key);
      } else {
        current.set(key, String(value));
      }
    });
    
    const queryString = current.toString();
    const newPath = queryString ? `${pathname}?${queryString}` : pathname;
    
    router.push(newPath, { scroll: false });
  }, [searchParams, pathname, router]);

  // Full path
  const fullPath = useMemo(() => {
    const queryString = searchParams.toString();
    return queryString ? `${pathname}?${queryString}` : pathname;
  }, [pathname, searchParams]);

  // Determine if edit mode
  const id = useMemo(() => {
    // Check common ID param names
    for (const key of ['id', 'orderId', 'dealerId', 'userId']) {
      const value = params[key as keyof T];
      if (value !== undefined) {
        return typeof value === 'string' ? value : Number(value);
      }
    }
    return null;
  }, [params]);

  const isEditMode = id !== null && id !== 'new';

  return {
    params,
    query,
    getParam,
    getNumber,
    getBoolean,
    getArray,
    setQuery,
    fullPath,
    isEditMode,
    id,
  };
}

// ============================================================================
// Helper Hook: useFormMode
// ============================================================================

export type FormMode = 'create' | 'edit' | 'view' | 'duplicate';

export interface UseFormModeReturn {
  mode: FormMode;
  isCreate: boolean;
  isEdit: boolean;
  isView: boolean;
  isDuplicate: boolean;
  id: string | number | null;
  title: string;
}

export function useFormMode(titleMap?: Record<FormMode, string>): UseFormModeReturn {
  const { isEditMode, id, query } = usePageParams();
  
  const mode = useMemo((): FormMode => {
    if (query.mode === 'view') return 'view';
    if (query.mode === 'duplicate') return 'duplicate';
    if (isEditMode) return 'edit';
    return 'create';
  }, [isEditMode, query.mode]);

  const defaultTitles: Record<FormMode, string> = {
    create: 'Создать',
    edit: 'Редактировать',
    view: 'Просмотр',
    duplicate: 'Копировать',
  };

  const titles = titleMap || defaultTitles;

  return {
    mode,
    isCreate: mode === 'create',
    isEdit: mode === 'edit',
    isView: mode === 'view',
    isDuplicate: mode === 'duplicate',
    id,
    title: titles[mode],
  };
}

// Note: All types are already exported with their declarations above.
