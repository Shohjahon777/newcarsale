"use client";

import { createContext, useContext, ReactNode } from 'react';
import type { 
  GridSchema, 
  ColumnDef, 
  ColumnState, 
  SelectionState,
  FilterClause,
  FilterOperator,
} from '@/types';

// ============================================================================
// Context Type
// ============================================================================

export interface GridContextValue<T = unknown> {
  // Schema
  schema: GridSchema<T>;
  
  // Data
  data: T[];
  count: number;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  
  // Columns
  columns: ColumnDef<T>[];
  visibleColumns: ColumnDef<T>[];
  columnStates: ColumnState[];
  setColumnStates: (states: ColumnState[]) => void;
  toggleColumnVisibility: (name: string) => void;
  reorderColumns: (startIndex: number, endIndex: number) => void;
  resizeColumn: (name: string, width: number) => void;
  resetColumns: () => void;
  
  // Selection
  selection: SelectionState<T>;
  
  // Sorting
  sort: string[];
  setSort: (sort: string[]) => void;
  toggleSort: (column: string) => void;
  getSortDirection: (column: string) => 'asc' | 'desc' | null;
  
  // Pagination
  page: number;
  limit: number;
  totalPages: number;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  
  // Search
  search: string;
  setSearch: (search: string) => void;
  
  // Column Search
  columnSearchValues: Record<string, { field: string; value: string; operator?: FilterOperator }>;
  setColumnSearch: (field: string, value: string, operator?: FilterOperator) => void;
  clearColumnSearch: (field?: string) => void;
  
  // Filters
  filters: FilterClause[];
  setFilters: (filters: FilterClause[]) => void;
  addFilter: (name: string, operator: FilterOperator, value: unknown) => void;
  removeFilter: (name: string) => void;
  clearFilters: () => void;
  hasFilterValues: () => boolean;
  
  // Filter Presets
  filterPresets: Array<{ id: string; name: string; pinned?: boolean }>;
  activePreset: { id: string; name: string; filters: Record<string, unknown> } | null;
  saveFilterPreset: (name: string, filters: Record<string, { operator: string; value: unknown }>) => void;
  loadFilterPreset: (id: string) => void;
  deleteFilterPreset: (id: string) => void;
  
  // Expansion
  expandedIds: Set<string | number>;
  toggleExpanded: (id: string | number) => void;
  isExpanded: (id: string | number) => boolean;
  
  // Actions
  refresh: () => void;
  exportToExcel: (columns?: string[], fileName?: string) => Promise<void>;
  exportToCsv: (columns?: string[], fileName?: string) => Promise<void>;
  isExporting: boolean;
  
  // Row ID
  getRowId: (row: T) => string | number;
  
  // Theme
  isDark: boolean;
  
  // UI State
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  showColumnManager: boolean;
  setShowColumnManager: (show: boolean) => void;
  rowSize: 'compact' | 'default' | 'comfortable';
  setRowSize: (size: 'compact' | 'default' | 'comfortable') => void;
}

// ============================================================================
// Context
// ============================================================================

const GridContext = createContext<GridContextValue | null>(null);

// ============================================================================
// Provider Component
// ============================================================================

interface GridProviderProps<T> {
  value: GridContextValue<T>;
  children: ReactNode;
}

export function GridProvider<T>({ value, children }: GridProviderProps<T>) {
  return (
    <GridContext.Provider value={value as GridContextValue}>
      {children}
    </GridContext.Provider>
  );
}

// ============================================================================
// Hook
// ============================================================================

export function useGridContext<T = unknown>(): GridContextValue<T> {
  const context = useContext(GridContext);
  
  if (!context) {
    throw new Error('useGridContext must be used within a GridProvider');
  }
  
  return context as GridContextValue<T>;
}
