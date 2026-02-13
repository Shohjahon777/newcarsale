/**
 * useLookup Hook
 * 
 * Provides autocomplete/typeahead functionality similar to Biruni's b-input.
 * Fetches data from API and allows searching/selecting items.
 * 
 * Features:
 * - Debounced search
 * - Keyboard navigation
 * - Caching with React Query
 * - Multi-select support
 * - Parent-child dependencies (cascading dropdowns)
 */

'use client';

import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';

// ============================================================================
// Types
// ============================================================================

export interface LookupItem {
  id: number | string;
  name: string;
  code?: string;
  [key: string]: unknown;
}

export interface UseLookupOptions<T extends LookupItem = LookupItem> {
  /** API path for fetching data (e.g., 'ap/color$lookup') */
  queryPath: string;
  
  /** Field name for display */
  displayField?: keyof T | string;
  
  /** Field name for value */
  valueField?: keyof T | string;
  
  /** Minimum characters before searching */
  minChars?: number;
  
  /** Search debounce delay in ms */
  debounceMs?: number;
  
  /** Parent field for cascading lookups */
  parentField?: string;
  
  /** Parent value for cascading lookups */
  parentValue?: number | string;
  
  /** Initial selected item(s) */
  initialValue?: T | T[];
  
  /** Enable multi-select */
  multiple?: boolean;
  
  /** Static options (skip API call) */
  staticOptions?: T[];
  
  /** Transform fetched data */
  transform?: (data: unknown[]) => T[];
  
  /** Additional filter params */
  extraParams?: Record<string, unknown>;
  
  /** When false, skips fetching (e.g. for dependent lookups) */
  enabled?: boolean;
  
  /** Enable keyboard navigation */
  enableKeyboard?: boolean;
  
  /** Fetch all on open (for small datasets) */
  fetchOnOpen?: boolean;
  
  /** Cache time in ms */
  cacheTime?: number;
}

export interface UseLookupReturn<T extends LookupItem = LookupItem> {
  // State
  isOpen: boolean;
  searchValue: string;
  selectedItem: T | null;
  selectedItems: T[];
  options: T[];
  highlightedIndex: number;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  
  // Actions
  setSearchValue: (value: string) => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  select: (item: T) => void;
  selectById: (id: number | string) => void;
  deselect: (item: T) => void;
  clear: () => void;
  highlightNext: () => void;
  highlightPrev: () => void;
  selectHighlighted: () => void;
  
  // Refs
  inputRef: React.RefObject<HTMLInputElement | null>;
  listRef: React.RefObject<HTMLDivElement | null>;
  
  // Computed
  displayValue: string;
  hasValue: boolean;
}

// ============================================================================
// Hook Implementation
// ============================================================================

export function useLookup<T extends LookupItem = LookupItem>(
  options: UseLookupOptions<T>
): UseLookupReturn<T> {
  const {
    queryPath,
    displayField = 'name',
    valueField = 'id',
    minChars = 0,
    debounceMs = 300,
    parentField,
    parentValue,
    initialValue,
    multiple = false,
    staticOptions,
    transform,
    extraParams = {},
    enabled: optionsEnabled = true,
    enableKeyboard = true,
    fetchOnOpen = false,
    cacheTime = 5 * 60 * 1000, // 5 minutes
  } = options;

  // State
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [selectedItems, setSelectedItems] = useState<T[]>(() => {
    if (!initialValue) return [];
    return Array.isArray(initialValue) ? initialValue : [initialValue];
  });

  // Refs
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Debounce search value
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, debounceMs);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [searchValue, debounceMs]);

  // Build query params
  const queryParams = useMemo(() => {
    const params: Record<string, unknown> = {
      ...extraParams,
    };

    if (debouncedSearch && debouncedSearch.length >= minChars) {
      params.search = debouncedSearch;
    }

    if (parentField && parentValue !== undefined) {
      params[parentField] = parentValue;
    }

    return params;
  }, [debouncedSearch, minChars, parentField, parentValue, extraParams]);

  // Determine if we should fetch
  const shouldFetch = useMemo(() => {
    if (!optionsEnabled) return false;
    if (staticOptions) return false;
    if (!isOpen && !fetchOnOpen) return false;
    if (minChars > 0 && debouncedSearch.length < minChars) return false;
    if (parentField && parentValue === undefined) return false;
    return true;
  }, [optionsEnabled, staticOptions, isOpen, fetchOnOpen, minChars, debouncedSearch, parentField, parentValue]);

  // Query for fetching options
  const {
    data: fetchedOptions = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['lookup', queryPath, queryParams],
    queryFn: async () => {
      const response = await apiClient.query<{ data: unknown[] }>(queryPath, {
        filter: Object.entries(queryParams).map(([field, value]) => 
          [field, '=' as const, value] as const
        ),
        limit: 50,
      });
      
      const items = response.data || [];
      
      if (transform) {
        return transform(items);
      }
      
      return items as unknown as T[];
    },
    enabled: shouldFetch,
    staleTime: cacheTime,
    gcTime: cacheTime,
  });

  // Use static options or fetched options
  const options_list = useMemo(() => {
    if (staticOptions) {
      // Filter static options by search
      if (debouncedSearch) {
        const search = debouncedSearch.toLowerCase();
        return staticOptions.filter(item => {
          const display = String(item[displayField] || '').toLowerCase();
          const code = String(item.code || '').toLowerCase();
          return display.includes(search) || code.includes(search);
        });
      }
      return staticOptions;
    }
    return fetchedOptions;
  }, [staticOptions, fetchedOptions, debouncedSearch, displayField]);

  // Single selected item
  const selectedItem = selectedItems[0] || null;

  // Display value
  const displayValue = useMemo(() => {
    if (multiple) {
      return selectedItems.map(item => String(item[displayField])).join(', ');
    }
    if (selectedItem) {
      return String(selectedItem[displayField] || '');
    }
    return '';
  }, [selectedItems, selectedItem, displayField, multiple]);

  // Has value
  const hasValue = selectedItems.length > 0;

  // Actions
  const open = useCallback(() => {
    setIsOpen(true);
    setHighlightedIndex(-1);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSearchValue('');
    setHighlightedIndex(-1);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, open, close]);

  const select = useCallback((item: T) => {
    if (multiple) {
      setSelectedItems(prev => {
        const exists = prev.some(i => i[valueField] === item[valueField]);
        if (exists) {
          return prev.filter(i => i[valueField] !== item[valueField]);
        }
        return [...prev, item];
      });
    } else {
      setSelectedItems([item]);
      close();
    }
  }, [multiple, valueField, close]);

  const selectById = useCallback((id: number | string) => {
    const item = options_list.find(i => i[valueField] === id);
    if (item) {
      select(item);
    }
  }, [options_list, valueField, select]);

  const deselect = useCallback((item: T) => {
    setSelectedItems(prev => 
      prev.filter(i => i[valueField] !== item[valueField])
    );
  }, [valueField]);

  const clear = useCallback(() => {
    setSelectedItems([]);
    setSearchValue('');
  }, []);

  const highlightNext = useCallback(() => {
    setHighlightedIndex(prev => {
      const max = options_list.length - 1;
      return prev < max ? prev + 1 : 0;
    });
  }, [options_list.length]);

  const highlightPrev = useCallback(() => {
    setHighlightedIndex(prev => {
      const max = options_list.length - 1;
      return prev > 0 ? prev - 1 : max;
    });
  }, [options_list.length]);

  const selectHighlighted = useCallback(() => {
    if (highlightedIndex >= 0 && highlightedIndex < options_list.length) {
      select(options_list[highlightedIndex]);
    }
  }, [highlightedIndex, options_list, select]);

  // Keyboard navigation
  useEffect(() => {
    if (!enableKeyboard || !isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!inputRef.current?.contains(document.activeElement) && 
          !listRef.current?.contains(document.activeElement)) {
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          highlightNext();
          break;
        case 'ArrowUp':
          e.preventDefault();
          highlightPrev();
          break;
        case 'Enter':
          e.preventDefault();
          selectHighlighted();
          break;
        case 'Escape':
          e.preventDefault();
          close();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [enableKeyboard, isOpen, highlightNext, highlightPrev, selectHighlighted, close]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('[data-lookup-item]');
      const item = items[highlightedIndex] as HTMLElement;
      if (item) {
        item.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex]);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        !inputRef.current?.contains(e.target as Node) &&
        !listRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, close]);

  return {
    // State
    isOpen,
    searchValue,
    selectedItem,
    selectedItems,
    options: options_list,
    highlightedIndex,
    isLoading,
    isError,
    error: error as Error | null,
    
    // Actions
    setSearchValue,
    open,
    close,
    toggle,
    select,
    selectById,
    deselect,
    clear,
    highlightNext,
    highlightPrev,
    selectHighlighted,
    
    // Refs
    inputRef,
    listRef,
    
    // Computed
    displayValue,
    hasValue,
  };
}

// ============================================================================
// Helper Hook: useCascadingLookup
// ============================================================================

export interface CascadingLookupConfig<T extends LookupItem = LookupItem> {
  levels: Array<{
    key: string;
    queryPath: string;
    displayField?: string;
    parentKey?: string;
    options?: UseLookupOptions<T>;
  }>;
}

export function useCascadingLookup<T extends LookupItem = LookupItem>(
  config: CascadingLookupConfig<T>
) {
  const [values, setValues] = useState<Record<string, T | null>>({});

  const lookups = config.levels.map((level, index) => {
    const parentKey = level.parentKey || (index > 0 ? config.levels[index - 1].key : undefined);
    const parentValue = parentKey ? values[parentKey]?.id : undefined;

    return {
      key: level.key,
      lookup: useLookup<T>({
        queryPath: level.queryPath,
        displayField: level.displayField,
        parentField: parentKey,
        parentValue,
        ...level.options,
      }),
    };
  });

  const setValue = useCallback((key: string, item: T | null) => {
    setValues(prev => {
      const newValues = { ...prev, [key]: item };
      
      // Clear dependent values
      let found = false;
      for (const level of config.levels) {
        if (found) {
          newValues[level.key] = null;
        }
        if (level.key === key) {
          found = true;
        }
      }
      
      return newValues;
    });
  }, [config.levels]);

  const clear = useCallback(() => {
    setValues({});
    lookups.forEach(l => l.lookup.clear());
  }, [lookups]);

  return {
    values,
    lookups,
    setValue,
    clear,
  };
}

// Note: LookupItem, UseLookupOptions, UseLookupReturn, CascadingLookupConfig 
// are already exported with their declarations above.
