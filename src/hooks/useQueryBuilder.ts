"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiQuery, exportExcel } from "@/lib/api/client";
import { toast } from "@/components/ui/toast";
import type { 
  FilterClause, 
  FilterOperator, 
  QueryResponse,
  ColumnDef 
} from "@/types";

// ============================================================================
// Types
// ============================================================================

interface UseQueryBuilderOptions<T = unknown> {
  /** Columns to fetch (used if apiColumns not provided) */
  columns: string[];
  
  /** 
   * Explicit list of columns to send in API request.
   * If provided, this overrides columns + requiredFields.
   */
  apiColumns?: string[];
  
  /** Fields to search in */
  searchFields?: string[];
  
  /** Default sort order (prefix with - for descending) */
  defaultSort?: string[];
  
  /** Default page size */
  defaultLimit?: number;
  
  /** Additional parameters to include in every request */
  params?: Record<string, unknown>;
  
  /** Enable/disable the query */
  enabled?: boolean;
  
  /** Static WHERE clause */
  where?: FilterClause;
  
  /** Required fields (always included in column list) */
  requiredFields?: string[];
  
  /** Search debounce delay in milliseconds */
  searchDebounce?: number;
  
  /** Column search debounce delay in milliseconds */
  columnSearchDebounce?: number;
  
  /** Stale time for cache */
  staleTime?: number;
}

interface ColumnSearchValue {
  field: string;
  value: string;
  operator?: FilterOperator;
}

interface UseQueryBuilderResult<T> {
  // Query state
  data: T[];
  count: number;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isFetching: boolean;

  // Pagination
  page: number;
  limit: number;
  totalPages: number;
  offset: number;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  goToPage: (page: number) => void;
  hasNextPage: boolean;
  hasPrevPage: boolean;

  // Filtering - Basic
  filters: FilterClause[];
  addFilter: (name: string, op: FilterOperator, value: unknown) => void;
  removeFilter: (name: string) => void;
  setFilters: (filters: FilterClause[]) => void;
  clearFilters: () => void;
  hasFilterValues: () => boolean;

  // Filtering - Advanced (AND/OR/NOT)
  setComplexFilter: (filter: FilterClause) => void;
  addAndFilter: (filters: FilterClause[]) => void;
  addOrFilter: (filters: FilterClause[]) => void;
  addNotFilter: (filter: FilterClause) => void;

  // Column Search (per-column filtering with debounce)
  columnSearchValues: Record<string, ColumnSearchValue>;
  setColumnSearch: (field: string, value: string, operator?: FilterOperator) => void;
  clearColumnSearch: (field?: string) => void;

  // Sorting
  sort: string[];
  setSort: (sort: string[]) => void;
  toggleSort: (field: string) => void;
  clearSort: () => void;
  getSortDirection: (field: string) => 'asc' | 'desc' | null;

  // Search
  search: string;
  setSearch: (search: string) => void;
  debouncedSearch: string;

  // Actions
  refresh: () => void;
  refetch: () => Promise<void>;
  invalidate: () => void;
  
  // Export
  exportToExcel: (columns?: string[], fileName?: string) => Promise<void>;
  exportToCsv: (columns?: string[], fileName?: string) => Promise<void>;
  isExporting: boolean;

  // Meta
  queryKey: unknown[];
  path: string;
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Build the effective filter clause combining all filter sources
 */
function buildEffectiveFilters(
  simpleFilters: FilterClause[],
  columnSearchFilters: FilterClause[],
  staticWhere?: FilterClause
): FilterClause[] | undefined {
  const allFilters: FilterClause[] = [
    ...simpleFilters,
    ...columnSearchFilters,
  ];

  if (staticWhere) {
    allFilters.push(staticWhere);
  }

  if (allFilters.length === 0) return undefined;
  if (allFilters.length === 1) return [allFilters[0]];

  // Combine with AND
  return [['and', allFilters]];
}

/**
 * Convert column search values to filter clauses
 */
function columnSearchToFilters(values: Record<string, ColumnSearchValue>): FilterClause[] {
  return Object.values(values)
    .filter(v => v.value && v.value.trim() !== '')
    .map(v => {
      const operator = v.operator || 'search';
      const value = operator === 'search' ? `%${v.value}%` : v.value;
      return [v.field, operator, value] as FilterClause;
    });
}

// ============================================================================
// Custom Hook
// ============================================================================

/**
 * Enhanced Query Builder Hook
 * 
 * This replaces the Biruni bQuery factory with a React-friendly implementation.
 * Supports full Biruni filter clause syntax including AND/OR/NOT nesting.
 * 
 * @example
 * ```tsx
 * const query = useQueryBuilder<Order>('ap/order$list', {
 *   columns: ['id', 'code', 'customer_name', 'amount', 'status'],
 *   searchFields: ['code', 'customer_name'],
 *   defaultSort: ['-created_at'],
 *   requiredFields: ['id', 'status'],
 * });
 * 
 * // Simple filter
 * query.addFilter('status', '=', 'A');
 * 
 * // Complex filter with AND/OR
 * query.setComplexFilter(['or', [
 *   ['and', [['status', '=', 'A'], ['amount', '>', 1000]]],
 *   ['type', '=', 'VIP']
 * ]]);
 * 
 * // Column search with debounce
 * query.setColumnSearch('name', 'test');
 * 
 * // Export
 * await query.exportToExcel(['code', 'name', 'amount'], 'orders.xlsx');
 * ```
 */
export function useQueryBuilder<T = unknown>(
  path: string,
  options: UseQueryBuilderOptions<T>
): UseQueryBuilderResult<T> {
  const queryClient = useQueryClient();

  // ============================================================================
  // State
  // ============================================================================
  
  const [filters, setFilters] = useState<FilterClause[]>([]);
  const [complexFilter, setComplexFilter] = useState<FilterClause | null>(null);
  const [columnSearchValues, setColumnSearchValues] = useState<Record<string, ColumnSearchValue>>({});
  const [debouncedColumnSearch, setDebouncedColumnSearch] = useState<Record<string, ColumnSearchValue>>({});
  const [sort, setSort] = useState(options.defaultSort || []);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(options.defaultLimit || 20);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // Debounce timers
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const columnSearchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ============================================================================
  // Debounced Search Effect
  // ============================================================================
  
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to first page on search
    }, options.searchDebounce || 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [search, options.searchDebounce]);

  // ============================================================================
  // Debounced Column Search Effect
  // ============================================================================
  
  useEffect(() => {
    if (columnSearchTimeoutRef.current) {
      clearTimeout(columnSearchTimeoutRef.current);
    }

    columnSearchTimeoutRef.current = setTimeout(() => {
      setDebouncedColumnSearch(columnSearchValues);
      setPage(1); // Reset to first page on column search
    }, options.columnSearchDebounce || 1000);

    return () => {
      if (columnSearchTimeoutRef.current) {
        clearTimeout(columnSearchTimeoutRef.current);
      }
    };
  }, [columnSearchValues, options.columnSearchDebounce]);

  // ============================================================================
  // Build Query Parameters
  // ============================================================================
  
  // Use apiColumns if provided, otherwise merge columns with required fields
  const effectiveColumns = useMemo(() => {
    // If explicit apiColumns provided, use them directly
    if (options.apiColumns && options.apiColumns.length > 0) {
      return options.apiColumns;
    }
    
    // Otherwise, merge columns with required fields
    const cols = new Set(options.columns);
    if (options.requiredFields) {
      options.requiredFields.forEach(f => cols.add(f));
    }
    return Array.from(cols);
  }, [options.apiColumns, options.columns, options.requiredFields]);

  // Build effective filters
  const effectiveFilters = useMemo(() => {
    const columnSearchFilters = columnSearchToFilters(debouncedColumnSearch);
    
    // If we have a complex filter, use it
    if (complexFilter) {
      return buildEffectiveFilters([complexFilter], columnSearchFilters, options.where);
    }
    
    return buildEffectiveFilters(filters, columnSearchFilters, options.where);
  }, [filters, complexFilter, debouncedColumnSearch, options.where]);

  // Build query key for React Query caching
  const queryKey = useMemo(
    () => [
      path, 
      { 
        filters: effectiveFilters, 
        sort, 
        page, 
        limit, 
        search: debouncedSearch, 
        params: options.params 
      }
    ],
    [path, effectiveFilters, sort, page, limit, debouncedSearch, options.params]
  );

  // ============================================================================
  // Execute Query
  // ============================================================================
  
  const query = useQuery<QueryResponse<T>, Error>({
    queryKey,
    queryFn: () =>
      apiQuery<T>(
        path, 
        {
          column: effectiveColumns,
          filter: effectiveFilters,
          sort: sort.length > 0 ? sort : undefined,
          offset: (page - 1) * limit,
          limit,
          search: debouncedSearch || undefined,
          searchFields: debouncedSearch ? options.searchFields : undefined,
          param: options.params,
        },
        // Pass column names for 2D array to object transformation
        // Biruni backend returns data as [[val1, val2], ...] which needs to be 
        // converted to [{col1: val1, col2: val2}, ...] using column order
        effectiveColumns
      ),
    enabled: options.enabled !== false,
    staleTime: options.staleTime ?? 5 * 60 * 1000, // 5 minutes default
    retry: false, // Don't retry on error — show toast immediately
  });

  // Show toast on API error
  useEffect(() => {
    if (query.error) {
      toast.error(`Ошибка загрузки данных: ${query.error.message || 'Неизвестная ошибка'}`);
    }
  }, [query.error]);

  // ============================================================================
  // Computed Values
  // ============================================================================
  
  const count = query.data?.count || 0;
  const offset = (page - 1) * limit;
  const totalPages = Math.max(1, Math.ceil(count / limit));
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  // ============================================================================
  // Filter Handlers
  // ============================================================================
  
  const addFilter = useCallback(
    (name: string, op: FilterOperator, value: unknown) => {
      if (value === null || value === undefined || value === '') {
        // Remove filter if value is empty
        setFilters(prev => prev.filter(f => !Array.isArray(f) || f[0] !== name));
      } else {
        setFilters(prev => {
          // Remove existing filter for this field
          const filtered = prev.filter(f => !Array.isArray(f) || f[0] !== name);
          return [...filtered, [name, op, value] as FilterClause];
        });
      }
      setPage(1);
    },
    []
  );

  const removeFilter = useCallback((name: string) => {
    setFilters(prev => prev.filter(f => !Array.isArray(f) || f[0] !== name));
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters([]);
    setComplexFilter(null);
    setColumnSearchValues({});
    setPage(1);
  }, []);

  const hasFilterValues = useCallback(() => {
    return filters.length > 0 || 
           complexFilter !== null || 
           Object.keys(columnSearchValues).length > 0;
  }, [filters, complexFilter, columnSearchValues]);

  // Advanced filter handlers
  const addAndFilter = useCallback((filterList: FilterClause[]) => {
    setFilters(prev => [...prev, ['and', filterList]]);
    setPage(1);
  }, []);

  const addOrFilter = useCallback((filterList: FilterClause[]) => {
    setFilters(prev => [...prev, ['or', filterList]]);
    setPage(1);
  }, []);

  const addNotFilter = useCallback((filter: FilterClause) => {
    setFilters(prev => [...prev, ['not', filter]]);
    setPage(1);
  }, []);

  const handleSetComplexFilter = useCallback((filter: FilterClause) => {
    setComplexFilter(filter);
    setFilters([]); // Clear simple filters when using complex filter
    setPage(1);
  }, []);

  // ============================================================================
  // Column Search Handlers
  // ============================================================================
  
  const setColumnSearch = useCallback((field: string, value: string, operator?: FilterOperator) => {
    setColumnSearchValues(prev => {
      if (!value || value.trim() === '') {
        const next = { ...prev };
        delete next[field];
        return next;
      }
      return {
        ...prev,
        [field]: { field, value, operator }
      };
    });
  }, []);

  const clearColumnSearch = useCallback((field?: string) => {
    if (field) {
      setColumnSearchValues(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    } else {
      setColumnSearchValues({});
    }
    setPage(1);
  }, []);

  // ============================================================================
  // Sort Handlers
  // ============================================================================
  
  const toggleSort = useCallback((field: string) => {
    setSort(prev => {
      const descField = `-${field}`;
      if (prev.includes(field)) {
        // Ascending -> Descending
        return prev.map(s => (s === field ? descField : s));
      } else if (prev.includes(descField)) {
        // Descending -> Remove
        return prev.filter(s => s !== descField);
      } else {
        // Not sorted -> Ascending (replace existing sort)
        return [field];
      }
    });
  }, []);

  const clearSort = useCallback(() => {
    setSort(options.defaultSort || []);
  }, [options.defaultSort]);

  const getSortDirection = useCallback((field: string): 'asc' | 'desc' | null => {
    if (sort.includes(field)) return 'asc';
    if (sort.includes(`-${field}`)) return 'desc';
    return null;
  }, [sort]);

  // ============================================================================
  // Pagination Handlers
  // ============================================================================
  
  const nextPage = useCallback(() => {
    if (hasNextPage) setPage(p => p + 1);
  }, [hasNextPage]);

  const prevPage = useCallback(() => {
    if (hasPrevPage) setPage(p => p - 1);
  }, [hasPrevPage]);

  const goToPage = useCallback((pageNum: number) => {
    const validPage = Math.max(1, Math.min(pageNum, totalPages));
    setPage(validPage);
  }, [totalPages]);

  // ============================================================================
  // Refresh Handlers
  // ============================================================================
  
  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: [path] });
  }, [queryClient, path]);

  const refetch = useCallback(async () => {
    await query.refetch();
  }, [query]);

  const invalidate = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: [path] });
  }, [queryClient, path]);

  // ============================================================================
  // Export Handlers
  // ============================================================================
  
  const exportToExcel = useCallback(async (columns?: string[], fileName?: string) => {
    setIsExporting(true);
    try {
      const exportColumns = columns || effectiveColumns;
      const name = fileName || `export_${new Date().toISOString().slice(0, 10)}.xlsx`;
      await exportExcel(path, exportColumns, effectiveFilters || [], name);
    } catch (err) {
      toast.error(`Ошибка экспорта: ${err instanceof Error ? err.message : 'Неизвестная ошибка'}`);
    } finally {
      setIsExporting(false);
    }
  }, [path, effectiveColumns, effectiveFilters]);

  const exportToCsv = useCallback(async (columns?: string[], fileName?: string) => {
    setIsExporting(true);
    try {
      // For CSV, we fetch all data and convert client-side
      const allData = await apiQuery<T>(path, {
        column: columns || effectiveColumns,
        filter: effectiveFilters,
        sort: sort.length > 0 ? sort : undefined,
        offset: 0,
        limit: 10000, // Max rows for CSV export
        search: debouncedSearch || undefined,
        searchFields: debouncedSearch ? options.searchFields : undefined,
        param: options.params,
      });

      // Convert to CSV
      const exportCols = columns || effectiveColumns;
      const headers = exportCols;
      const csvContent = [
        headers.join(','),
        ...allData.data.map((row: T) => 
          headers.map(h => {
            const value = (row as Record<string, unknown>)[h];
            if (value === null || value === undefined) return '';
            const str = String(value);
            // Escape quotes and wrap in quotes if contains comma
            if (str.includes(',') || str.includes('"') || str.includes('\n')) {
              return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
          }).join(',')
        )
      ].join('\n');

      // Download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName || `export_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(`Ошибка экспорта CSV: ${err instanceof Error ? err.message : 'Неизвестная ошибка'}`);
    } finally {
      setIsExporting(false);
    }
  }, [path, effectiveColumns, effectiveFilters, sort, debouncedSearch, options]);

  // ============================================================================
  // Return
  // ============================================================================
  
  return {
    // Query state
    data: query.data?.data || [],
    count,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    isFetching: query.isFetching,

    // Pagination
    page,
    limit,
    totalPages,
    offset,
    setPage,
    setLimit,
    nextPage,
    prevPage,
    goToPage,
    hasNextPage,
    hasPrevPage,

    // Filtering - Basic
    filters,
    addFilter,
    removeFilter,
    setFilters,
    clearFilters,
    hasFilterValues,

    // Filtering - Advanced
    setComplexFilter: handleSetComplexFilter,
    addAndFilter,
    addOrFilter,
    addNotFilter,

    // Column Search
    columnSearchValues,
    setColumnSearch,
    clearColumnSearch,

    // Sorting
    sort,
    setSort,
    toggleSort,
    clearSort,
    getSortDirection,

    // Search
    search,
    setSearch,
    debouncedSearch,

    // Actions
    refresh,
    refetch,
    invalidate,

    // Export
    exportToExcel,
    exportToCsv,
    isExporting,

    // Meta
    queryKey,
    path,
  };
}

// ============================================================================
// Helper hook for grid integration
// ============================================================================

/**
 * Create a query builder from a GridSchema
 */
export function useGridQuery<T = unknown>(
  schema: {
    queryPath: string;
    columns: ColumnDef<T>[];
    apiColumns?: string[];
    searchFields?: string[];
    requiredFields?: string[];
    extraColumns?: string[];
    defaultSort?: string[];
    defaultLimit?: number;
    where?: FilterClause;
    params?: Record<string, unknown>;
  },
  options?: { enabled?: boolean }
) {
  const columns = useMemo(() => {
    const cols = schema.columns.map(c => c.name);
    if (schema.extraColumns) {
      cols.push(...schema.extraColumns);
    }
    return cols;
  }, [schema.columns, schema.extraColumns]);

  return useQueryBuilder<T>(schema.queryPath, {
    columns,
    apiColumns: schema.apiColumns, // Use explicit apiColumns if provided
    searchFields: schema.searchFields,
    requiredFields: schema.requiredFields,
    defaultSort: schema.defaultSort,
    defaultLimit: schema.defaultLimit,
    where: schema.where,
    params: schema.params,
    enabled: options?.enabled,
  });
}
