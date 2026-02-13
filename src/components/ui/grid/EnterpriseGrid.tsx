"use client";

import React, { useState, useCallback, useMemo, memo } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/theme';
import { useGridQuery } from '@/hooks/useQueryBuilder';
import { useGridState } from '@/hooks/useGridState';
import { GridProvider, type GridContextValue } from './GridContext';
import { GridToolbar } from './GridToolbar';
import { GridHeader } from './GridHeader';
import { GridBody } from './GridBody';
import { GridPagination } from './GridPagination';
import { FilterPanel } from './FilterPanel';
import { cn } from '@/lib/utils';
import type { GridSchema, RowSize } from '@/types';

// ============================================================================
// Types
// ============================================================================

export interface EnterpriseGridProps<T = unknown> {
  /** Grid schema configuration */
  schema: GridSchema<T>;
  
  /** Additional class name */
  className?: string;
  
  /** Override loading state */
  loading?: boolean;
  
  /** Disable the grid */
  disabled?: boolean;
  
  /** Custom empty state */
  emptyState?: React.ReactNode;
  
  /** Custom loading state */
  loadingState?: React.ReactNode;
  
  /** Called when row is clicked */
  onRowClick?: (row: T) => void;
  
  /** Called when row is double-clicked */
  onRowDoubleClick?: (row: T) => void;
  
  /** Called when selection changes */
  onSelectionChange?: (rows: T[]) => void;
  
  /**
   * External/local data to render instead of fetching from API.
   * When provided, the API query is disabled and this data is used directly.
   * Useful for mock data or client-side data sources.
   */
  externalData?: T[];
  
  /** Total count for external data (defaults to externalData.length) */
  externalCount?: number;
}

// ============================================================================
// Styles
// ============================================================================

const gridStyles = {
  container: {
    dark: 'bg-white/[0.03] backdrop-blur-xl border-white/[0.06]',
    light: 'bg-white/70 backdrop-blur-xl border-gray-200/60',
  },
  shadow: {
    dark: 'shadow-xl shadow-black/10',
    light: 'shadow-lg shadow-gray-200/40',
  },
};

// ============================================================================
// Component
// ============================================================================

function EnterpriseGridInner<T = unknown>({
  schema,
  className,
  loading,
  disabled,
  emptyState,
  loadingState,
  onRowClick,
  onRowDoubleClick,
  onSelectionChange,
  externalData,
  externalCount,
}: EnterpriseGridProps<T>) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  const hasExternalData = externalData !== undefined;

  // UI State
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnManager, setShowColumnManager] = useState(false);
  const [rowSize, setRowSize] = useState<RowSize>(schema.rowSize || 'default');

  // Get row ID function
  const getRowId = useCallback((row: T): string | number => {
    if (schema.getRowId) {
      return schema.getRowId(row);
    }
    // Try common ID fields
    const r = row as Record<string, unknown>;
    return (r.id || r.user_id || r.dealer_id || r.color_id || r.role_id || 0) as string | number;
  }, [schema.getRowId]);

  // Query hook (disabled when externalData is provided)
  const query = useGridQuery<T>(schema, { enabled: !hasExternalData });

  // Grid state hook
  const gridState = useGridState<T>(
    {
      gridName: schema.name,
      columns: schema.columns,
      persist: schema.persistState !== false,
      getRowId,
      defaultPageSize: schema.defaultLimit || 20,
      defaultSort: schema.defaultSort,
    },
    query.data
  );

  // Sync sort from grid state to query (on initial load)
  // Query manages its own sort state, but grid state can have persisted sort

  // Handle selection change
  const handleSelectionChange = useCallback((rows: T[]) => {
    onSelectionChange?.(rows);
    schema.onSelectionChange?.(rows);
  }, [onSelectionChange, schema.onSelectionChange]);

  // Handle row double-click
  const handleRowDoubleClick = useCallback((row: T) => {
    onRowDoubleClick?.(row);
    
    if (schema.onDblClick === 'edit' && schema.actions?.edit?.onClick) {
      schema.actions.edit.onClick(row);
    } else if (schema.onDblClick === 'view' && schema.actions?.view?.onClick) {
      schema.actions.view.onClick(row);
    } else if (typeof schema.onDblClick === 'function') {
      schema.onDblClick(row);
    }
  }, [onRowDoubleClick, schema]);

  // Resolve effective data (external or from API)
  const effectiveData = hasExternalData ? externalData : query.data;
  const effectiveCount = hasExternalData ? (externalCount ?? externalData.length) : query.count;

  // Build context value
  const contextValue = useMemo<GridContextValue<T>>(() => ({
    // Schema
    schema,
    
    // Data
    data: effectiveData,
    count: effectiveCount,
    isLoading: hasExternalData ? (loading ?? false) : (loading ?? query.isLoading),
    isFetching: hasExternalData ? false : query.isFetching,
    error: hasExternalData ? null : query.error,
    
    // Columns
    columns: schema.columns,
    visibleColumns: gridState.visibleColumns,
    columnStates: gridState.columnStates,
    setColumnStates: gridState.setColumnStates,
    toggleColumnVisibility: gridState.toggleColumnVisibility,
    reorderColumns: gridState.reorderColumns,
    resizeColumn: gridState.resizeColumn,
    resetColumns: gridState.resetColumns,
    
    // Selection
    selection: gridState.selection,
    
    // Sorting
    sort: query.sort,
    setSort: query.setSort,
    toggleSort: query.toggleSort,
    getSortDirection: query.getSortDirection,
    
    // Pagination
    page: query.page,
    limit: query.limit,
    totalPages: query.totalPages,
    setPage: query.setPage,
    setLimit: query.setLimit,
    nextPage: query.nextPage,
    prevPage: query.prevPage,
    hasNextPage: query.hasNextPage,
    hasPrevPage: query.hasPrevPage,
    
    // Search
    search: query.search,
    setSearch: query.setSearch,
    
    // Column Search
    columnSearchValues: query.columnSearchValues,
    setColumnSearch: query.setColumnSearch,
    clearColumnSearch: query.clearColumnSearch,
    
    // Filters
    filters: query.filters,
    setFilters: query.setFilters,
    addFilter: query.addFilter,
    removeFilter: query.removeFilter,
    clearFilters: query.clearFilters,
    hasFilterValues: query.hasFilterValues,
    
    // Filter Presets
    filterPresets: gridState.filterPresets,
    activePreset: gridState.activePreset,
    saveFilterPreset: gridState.saveFilterPreset,
    loadFilterPreset: gridState.loadFilterPreset,
    deleteFilterPreset: gridState.deleteFilterPreset,
    
    // Expansion
    expandedIds: gridState.expandedIds,
    toggleExpanded: gridState.toggleExpanded,
    isExpanded: gridState.isExpanded,
    
    // Actions
    refresh: query.refresh,
    exportToExcel: query.exportToExcel,
    exportToCsv: query.exportToCsv,
    isExporting: query.isExporting,
    
    // Row ID
    getRowId,
    
    // Theme
    isDark,
    
    // UI State
    showFilters,
    setShowFilters,
    showColumnManager,
    setShowColumnManager,
    rowSize,
    setRowSize,
  }), [
    schema, query, gridState, getRowId, isDark,
    showFilters, showColumnManager, rowSize, loading,
    effectiveData, effectiveCount, hasExternalData,
  ]);

  return (
    <GridProvider value={contextValue}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          'flex flex-col h-full rounded-2xl border overflow-hidden',
          gridStyles.container[isDark ? 'dark' : 'light'],
          gridStyles.shadow[isDark ? 'dark' : 'light'],
          disabled && 'opacity-50 pointer-events-none',
          className
        )}
      >
        {/* Toolbar */}
        <GridToolbar />

        {/* Table */}
        <div className="flex-grow flex overflow-hidden relative">
          <div className="flex-grow flex flex-col overflow-hidden">
            {/* Header */}
            <GridHeader />

            {/* Body */}
            <GridBody
              emptyState={emptyState}
              loadingState={loadingState}
              onRowClick={onRowClick as ((row: unknown) => void) | undefined}
              onRowDoubleClick={handleRowDoubleClick as ((row: unknown) => void) | undefined}
            />
          </div>

          {/* Filter Panel (Slide-out) */}
          <FilterPanel />
        </div>

        {/* Pagination */}
        <GridPagination />
      </motion.div>
    </GridProvider>
  );
}

// ============================================================================
// Memoized Export
// ============================================================================

export const EnterpriseGrid = memo(EnterpriseGridInner) as typeof EnterpriseGridInner;
