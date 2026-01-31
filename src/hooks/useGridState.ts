"use client";

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { 
  ColumnState, 
  GridState, 
  FilterPreset, 
  ColumnDef,
  SelectionState 
} from '@/types';

// ============================================================================
// Types
// ============================================================================

interface UseGridStateOptions<T = unknown> {
  /** Unique grid identifier for storage */
  gridName: string;
  
  /** Column definitions */
  columns: ColumnDef<T>[];
  
  /** Whether to persist state to localStorage */
  persist?: boolean;
  
  /** Get row ID function */
  getRowId?: (row: T) => string | number;
  
  /** Initial page size */
  defaultPageSize?: number;
  
  /** Initial sort */
  defaultSort?: string[];
}

interface UseGridStateResult<T = unknown> {
  // Column State
  columnStates: ColumnState[];
  setColumnStates: (states: ColumnState[]) => void;
  updateColumnState: (name: string, updates: Partial<ColumnState>) => void;
  toggleColumnVisibility: (name: string) => void;
  reorderColumns: (startIndex: number, endIndex: number) => void;
  resizeColumn: (name: string, width: number) => void;
  resetColumns: () => void;
  visibleColumns: ColumnDef<T>[];
  
  // Filter Presets
  filterPresets: FilterPreset[];
  activePreset: FilterPreset | null;
  saveFilterPreset: (name: string, filters: Record<string, { operator: string; value: unknown }>) => void;
  loadFilterPreset: (id: string) => void;
  deleteFilterPreset: (id: string) => void;
  pinFilterPreset: (id: string, pinned: boolean) => void;
  clearActivePreset: () => void;
  
  // Selection State
  selection: SelectionState<T>;
  selectedIds: Set<string | number>;
  setSelectedIds: (ids: Set<string | number>) => void;
  
  // Expanded State (for expandable rows)
  expandedIds: Set<string | number>;
  toggleExpanded: (id: string | number) => void;
  expandAll: (ids: (string | number)[]) => void;
  collapseAll: () => void;
  isExpanded: (id: string | number) => boolean;
  
  // Grid Settings
  pageSize: number;
  setPageSize: (size: number) => void;
  sortOrder: string[];
  setSortOrder: (sort: string[]) => void;
  
  // State Management
  saveState: () => void;
  loadState: () => void;
  resetState: () => void;
}

// ============================================================================
// Storage Keys
// ============================================================================

const STORAGE_PREFIX = 'grid_state_';

function getStorageKey(gridName: string): string {
  return `${STORAGE_PREFIX}${gridName}`;
}

function getFilterStorageKey(gridName: string): string {
  return `${STORAGE_PREFIX}${gridName}_filters`;
}

// ============================================================================
// Utility Functions
// ============================================================================

function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn(`Failed to load grid state from storage: ${key}`, e);
  }
  
  return defaultValue;
}

function saveToStorage(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Failed to save grid state to storage: ${key}`, e);
  }
}

function createDefaultColumnStates<T>(columns: ColumnDef<T>[]): ColumnState[] {
  return columns.map((col, index) => ({
    name: col.name,
    visible: !col.hidden,
    width: col.width,
    order: index,
  }));
}

// ============================================================================
// Hook
// ============================================================================

/**
 * Hook for managing persistent grid state
 * 
 * Handles column visibility/order, filter presets, selection, and expansion.
 * State is persisted to localStorage when persist option is enabled.
 * 
 * @example
 * ```tsx
 * const gridState = useGridState({
 *   gridName: 'dealer_list',
 *   columns: schema.columns,
 *   persist: true,
 *   getRowId: (row) => row.dealer_id,
 * });
 * 
 * // Toggle column visibility
 * gridState.toggleColumnVisibility('address');
 * 
 * // Save filter preset
 * gridState.saveFilterPreset('Active Dealers', { status: { operator: '=', value: 'A' } });
 * 
 * // Selection
 * gridState.selection.toggle(rowId);
 * const selectedRows = gridState.selection.rows();
 * ```
 */
export function useGridState<T = unknown>(
  options: UseGridStateOptions<T>,
  data: T[] = []
): UseGridStateResult<T> {
  const { 
    gridName, 
    columns, 
    persist = true, 
    getRowId = (row: T) => (row as { id?: string | number }).id || 0,
    defaultPageSize = 20,
    defaultSort = [],
  } = options;

  // Storage keys
  const storageKey = getStorageKey(gridName);
  const filterStorageKey = getFilterStorageKey(gridName);

  // ============================================================================
  // Column State
  // ============================================================================
  
  const defaultColumnStates = useMemo(
    () => createDefaultColumnStates(columns),
    [columns]
  );

  const [columnStates, setColumnStatesInternal] = useState<ColumnState[]>(() => {
    if (persist) {
      const saved = loadFromStorage<GridState | null>(storageKey, null);
      if (saved?.columns) {
        // Merge saved state with current columns (in case columns changed)
        const savedMap = new Map(saved.columns.map(c => [c.name, c]));
        return columns.map((col, index) => {
          const saved = savedMap.get(col.name);
          return saved || {
            name: col.name,
            visible: !col.hidden,
            width: col.width,
            order: index,
          };
        });
      }
    }
    return defaultColumnStates;
  });

  const setColumnStates = useCallback((statesOrUpdater: ColumnState[] | ((prev: ColumnState[]) => ColumnState[])) => {
    if (typeof statesOrUpdater === 'function') {
      setColumnStatesInternal((prev) => {
        const newStates = statesOrUpdater(prev);
        if (persist) {
          const current = loadFromStorage<GridState>(storageKey, { 
            columns: [], 
            filterPresets: [], 
            pageSize: defaultPageSize,
            sort: defaultSort,
          });
          saveToStorage(storageKey, { ...current, columns: newStates });
        }
        return newStates;
      });
    } else {
      setColumnStatesInternal(statesOrUpdater);
      if (persist) {
        const current = loadFromStorage<GridState>(storageKey, { 
          columns: [], 
          filterPresets: [], 
          pageSize: defaultPageSize,
          sort: defaultSort,
        });
        saveToStorage(storageKey, { ...current, columns: statesOrUpdater });
      }
    }
  }, [persist, storageKey, defaultPageSize, defaultSort]);

  const updateColumnState = useCallback((name: string, updates: Partial<ColumnState>) => {
    setColumnStates((prev: ColumnState[]) => 
      prev.map(col => col.name === name ? { ...col, ...updates } : col)
    );
  }, [setColumnStates]);

  const toggleColumnVisibility = useCallback((name: string) => {
    setColumnStates((prev: ColumnState[]) => 
      prev.map(col => col.name === name ? { ...col, visible: !col.visible } : col)
    );
  }, [setColumnStates]);

  const reorderColumns = useCallback((startIndex: number, endIndex: number) => {
    setColumnStates((prev: ColumnState[]) => {
      const result = [...prev];
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result.map((col, index) => ({ ...col, order: index }));
    });
  }, [setColumnStates]);

  const resizeColumn = useCallback((name: string, width: number) => {
    updateColumnState(name, { width });
  }, [updateColumnState]);

  const resetColumns = useCallback(() => {
    setColumnStates(defaultColumnStates);
  }, [setColumnStates, defaultColumnStates]);

  // Visible columns sorted by order
  const visibleColumns = useMemo(() => {
    const stateMap = new Map(columnStates.map(s => [s.name, s]));
    return columns
      .filter(col => {
        const state = stateMap.get(col.name);
        return state?.visible !== false;
      })
      .sort((a, b) => {
        const stateA = stateMap.get(a.name);
        const stateB = stateMap.get(b.name);
        return (stateA?.order || 0) - (stateB?.order || 0);
      })
      .map(col => {
        const state = stateMap.get(col.name);
        if (state?.width) {
          return { ...col, width: state.width };
        }
        return col;
      });
  }, [columns, columnStates]);

  // ============================================================================
  // Filter Presets
  // ============================================================================
  
  const [filterPresets, setFilterPresetsInternal] = useState<FilterPreset[]>(() => {
    if (persist) {
      return loadFromStorage<FilterPreset[]>(filterStorageKey, []);
    }
    return [];
  });

  const [activePresetId, setActivePresetId] = useState<string | null>(() => {
    if (persist) {
      const saved = loadFromStorage<GridState | null>(storageKey, null);
      return saved?.activePresetId || null;
    }
    return null;
  });

  const activePreset = useMemo(
    () => filterPresets.find(p => p.id === activePresetId) || null,
    [filterPresets, activePresetId]
  );

  const saveFilterPreset = useCallback((
    name: string, 
    filters: Record<string, { operator: string; value: unknown }>
  ) => {
    const newPreset: FilterPreset = {
      id: `preset_${Date.now()}`,
      name,
      filters: filters as Record<string, { operator: import("@/types").FilterOperator; value: unknown }>,
      pinned: false,
      orderNo: filterPresets.length,
    };
    
    const updated = [...filterPresets, newPreset];
    setFilterPresetsInternal(updated);
    setActivePresetId(newPreset.id);
    
    if (persist) {
      saveToStorage(filterStorageKey, updated);
      const current = loadFromStorage<GridState>(storageKey, { 
        columns: columnStates, 
        filterPresets: updated, 
        pageSize: defaultPageSize,
        sort: defaultSort,
      });
      saveToStorage(storageKey, { ...current, activePresetId: newPreset.id });
    }
  }, [filterPresets, persist, filterStorageKey, storageKey, columnStates, defaultPageSize, defaultSort]);

  const loadFilterPreset = useCallback((id: string) => {
    setActivePresetId(id);
    if (persist) {
      const current = loadFromStorage<GridState>(storageKey, { 
        columns: columnStates, 
        filterPresets, 
        pageSize: defaultPageSize,
        sort: defaultSort,
      });
      saveToStorage(storageKey, { ...current, activePresetId: id });
    }
  }, [persist, storageKey, columnStates, filterPresets, defaultPageSize, defaultSort]);

  const deleteFilterPreset = useCallback((id: string) => {
    const updated = filterPresets.filter(p => p.id !== id);
    setFilterPresetsInternal(updated);
    
    if (activePresetId === id) {
      setActivePresetId(null);
    }
    
    if (persist) {
      saveToStorage(filterStorageKey, updated);
    }
  }, [filterPresets, activePresetId, persist, filterStorageKey]);

  const pinFilterPreset = useCallback((id: string, pinned: boolean) => {
    const updated = filterPresets.map(p => 
      p.id === id ? { ...p, pinned } : { ...p, pinned: false }
    );
    setFilterPresetsInternal(updated);
    
    if (persist) {
      saveToStorage(filterStorageKey, updated);
    }
  }, [filterPresets, persist, filterStorageKey]);

  const clearActivePreset = useCallback(() => {
    setActivePresetId(null);
    if (persist) {
      const current = loadFromStorage<GridState>(storageKey, { 
        columns: columnStates, 
        filterPresets, 
        pageSize: defaultPageSize,
        sort: defaultSort,
      });
      saveToStorage(storageKey, { ...current, activePresetId: undefined });
    }
  }, [persist, storageKey, columnStates, filterPresets, defaultPageSize, defaultSort]);

  // ============================================================================
  // Selection State
  // ============================================================================
  
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const selection = useMemo<SelectionState<T>>(() => {
    const ids = Array.from(selectedIds);
    const dataMap = new Map(data.map(row => [getRowId(row), row]));
    
    return {
      has: selectedIds.size > 0,
      size: selectedIds.size,
      rows: () => ids.map(id => dataMap.get(id)).filter(Boolean) as T[],
      ids: () => ids,
      isSelected: (id) => selectedIds.has(id),
      select: (id) => setSelectedIds(prev => new Set([...prev, id])),
      deselect: (id) => setSelectedIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      }),
      toggle: (id) => setSelectedIds(prev => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      }),
      selectAll: () => setSelectedIds(new Set(data.map(row => getRowId(row)))),
      deselectAll: () => setSelectedIds(new Set()),
      toggleAll: () => {
        if (selectedIds.size === data.length) {
          setSelectedIds(new Set());
        } else {
          setSelectedIds(new Set(data.map(row => getRowId(row))));
        }
      },
    };
  }, [selectedIds, data, getRowId]);

  // ============================================================================
  // Expanded State
  // ============================================================================
  
  const [expandedIds, setExpandedIds] = useState<Set<string | number>>(new Set());

  const toggleExpanded = useCallback((id: string | number) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const expandAll = useCallback((ids: (string | number)[]) => {
    setExpandedIds(new Set(ids));
  }, []);

  const collapseAll = useCallback(() => {
    setExpandedIds(new Set());
  }, []);

  const isExpanded = useCallback((id: string | number) => {
    return expandedIds.has(id);
  }, [expandedIds]);

  // ============================================================================
  // Grid Settings
  // ============================================================================
  
  const [pageSize, setPageSizeInternal] = useState(() => {
    if (persist) {
      const saved = loadFromStorage<GridState | null>(storageKey, null);
      return saved?.pageSize || defaultPageSize;
    }
    return defaultPageSize;
  });

  const [sortOrder, setSortOrderInternal] = useState<string[]>(() => {
    if (persist) {
      const saved = loadFromStorage<GridState | null>(storageKey, null);
      return saved?.sort || defaultSort;
    }
    return defaultSort;
  });

  const setPageSize = useCallback((size: number) => {
    setPageSizeInternal(size);
    if (persist) {
      const current = loadFromStorage<GridState>(storageKey, { 
        columns: columnStates, 
        filterPresets, 
        pageSize: size,
        sort: sortOrder,
      });
      saveToStorage(storageKey, { ...current, pageSize: size });
    }
  }, [persist, storageKey, columnStates, filterPresets, sortOrder]);

  const setSortOrder = useCallback((sort: string[]) => {
    setSortOrderInternal(sort);
    if (persist) {
      const current = loadFromStorage<GridState>(storageKey, { 
        columns: columnStates, 
        filterPresets, 
        pageSize,
        sort,
      });
      saveToStorage(storageKey, { ...current, sort });
    }
  }, [persist, storageKey, columnStates, filterPresets, pageSize]);

  // ============================================================================
  // State Management
  // ============================================================================
  
  const saveState = useCallback(() => {
    if (!persist) return;
    
    const state: GridState = {
      columns: columnStates,
      filterPresets,
      activePresetId: activePresetId || undefined,
      pageSize,
      sort: sortOrder,
    };
    
    saveToStorage(storageKey, state);
    saveToStorage(filterStorageKey, filterPresets);
  }, [persist, storageKey, filterStorageKey, columnStates, filterPresets, activePresetId, pageSize, sortOrder]);

  const loadState = useCallback(() => {
    if (!persist) return;
    
    const saved = loadFromStorage<GridState | null>(storageKey, null);
    if (saved) {
      if (saved.columns) setColumnStatesInternal(saved.columns);
      if (saved.pageSize) setPageSizeInternal(saved.pageSize);
      if (saved.sort) setSortOrderInternal(saved.sort);
      if (saved.activePresetId) setActivePresetId(saved.activePresetId);
    }
    
    const savedFilters = loadFromStorage<FilterPreset[]>(filterStorageKey, []);
    setFilterPresetsInternal(savedFilters);
  }, [persist, storageKey, filterStorageKey]);

  const resetState = useCallback(() => {
    setColumnStatesInternal(defaultColumnStates);
    setFilterPresetsInternal([]);
    setActivePresetId(null);
    setPageSizeInternal(defaultPageSize);
    setSortOrderInternal(defaultSort);
    setSelectedIds(new Set());
    setExpandedIds(new Set());
    
    if (persist) {
      localStorage.removeItem(storageKey);
      localStorage.removeItem(filterStorageKey);
    }
  }, [defaultColumnStates, defaultPageSize, defaultSort, persist, storageKey, filterStorageKey]);

  // Load pinned filter on mount
  useEffect(() => {
    const pinnedPreset = filterPresets.find(p => p.pinned);
    if (pinnedPreset && !activePresetId) {
      setActivePresetId(pinnedPreset.id);
    }
  }, [filterPresets, activePresetId]);

  // ============================================================================
  // Return
  // ============================================================================
  
  return {
    // Column State
    columnStates,
    setColumnStates,
    updateColumnState,
    toggleColumnVisibility,
    reorderColumns,
    resizeColumn,
    resetColumns,
    visibleColumns,
    
    // Filter Presets
    filterPresets,
    activePreset,
    saveFilterPreset,
    loadFilterPreset,
    deleteFilterPreset,
    pinFilterPreset,
    clearActivePreset,
    
    // Selection State
    selection,
    selectedIds,
    setSelectedIds,
    
    // Expanded State
    expandedIds,
    toggleExpanded,
    expandAll,
    collapseAll,
    isExpanded,
    
    // Grid Settings
    pageSize,
    setPageSize,
    sortOrder,
    setSortOrder,
    
    // State Management
    saveState,
    loadState,
    resetState,
  };
}
