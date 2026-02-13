/**
 * useGridPersistence Hook
 * 
 * Handles persisting grid state to localStorage.
 * Saves column order, widths, visibility, and filter presets.
 * 
 * Storage key format: `grid-state-{gridName}`
 * 
 * Usage:
 * ```tsx
 * const { loadState, saveState, clearState } = useGridPersistence('ap/dealer_list');
 * 
 * // Load on mount
 * const initialState = loadState();
 * 
 * // Save when state changes
 * saveState({
 *   columns: [...],
 *   filters: [...],
 *   rowSize: 'default',
 * });
 * ```
 */

import { useCallback, useMemo } from 'react';
import type { ColumnState, FilterPreset, RowSize } from '@/types';

// ============================================================================
// Types
// ============================================================================

/**
 * Grid state that gets persisted
 */
export interface PersistedGridState {
  /** Column states (order, width, visibility) */
  columns?: ColumnState[];
  /** Saved filter presets */
  filterPresets?: FilterPreset[];
  /** Active filter preset ID */
  activePresetId?: string;
  /** Row size preference */
  rowSize?: RowSize;
  /** Page size preference */
  pageSize?: number;
  /** Last updated timestamp */
  updatedAt?: number;
}

/**
 * Hook return value
 */
export interface UseGridPersistenceResult {
  /** Storage key for this grid */
  storageKey: string;
  /** Load persisted state */
  loadState: () => PersistedGridState | null;
  /** Save state to localStorage */
  saveState: (state: Partial<PersistedGridState>) => void;
  /** Clear persisted state */
  clearState: () => void;
  /** Check if there's persisted state */
  hasPersistedState: () => boolean;
  /** Load specific property */
  loadProperty: <K extends keyof PersistedGridState>(key: K) => PersistedGridState[K] | undefined;
  /** Save specific property */
  saveProperty: <K extends keyof PersistedGridState>(key: K, value: PersistedGridState[K]) => void;
}

// ============================================================================
// Constants
// ============================================================================

const STORAGE_PREFIX = 'grid-state-';
const STORAGE_VERSION = 1;

// ============================================================================
// Hook Implementation
// ============================================================================

/**
 * Hook for persisting grid state to localStorage
 * 
 * @param gridName - Unique identifier for the grid (e.g., 'ap/dealer_list')
 */
export function useGridPersistence(gridName: string): UseGridPersistenceResult {
  // Generate storage key
  const storageKey = useMemo(
    () => `${STORAGE_PREFIX}${gridName.replace(/\//g, '-')}`,
    [gridName]
  );

  // Load state from localStorage
  const loadState = useCallback((): PersistedGridState | null => {
    if (typeof window === 'undefined') return null;
    
    try {
      const stored = localStorage.getItem(storageKey);
      if (!stored) return null;
      
      const parsed = JSON.parse(stored);
      
      // Check version compatibility
      if (parsed._version !== STORAGE_VERSION) {
        console.warn(`[GridPersistence] Outdated version for ${gridName}, clearing state`);
        localStorage.removeItem(storageKey);
        return null;
      }
      
      return parsed.state as PersistedGridState;
    } catch (error) {
      console.error(`[GridPersistence] Failed to load state for ${gridName}:`, error);
      return null;
    }
  }, [storageKey, gridName]);

  // Save state to localStorage
  const saveState = useCallback((state: Partial<PersistedGridState>) => {
    if (typeof window === 'undefined') return;
    
    try {
      const existing = loadState();
      const merged: PersistedGridState = {
        ...existing,
        ...state,
        updatedAt: Date.now(),
      };
      
      localStorage.setItem(storageKey, JSON.stringify({
        _version: STORAGE_VERSION,
        _gridName: gridName,
        state: merged,
      }));
    } catch (error) {
      console.error(`[GridPersistence] Failed to save state for ${gridName}:`, error);
    }
  }, [storageKey, gridName, loadState]);

  // Clear persisted state
  const clearState = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error(`[GridPersistence] Failed to clear state for ${gridName}:`, error);
    }
  }, [storageKey, gridName]);

  // Check if persisted state exists
  const hasPersistedState = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(storageKey) !== null;
  }, [storageKey]);

  // Load specific property
  const loadProperty = useCallback(<K extends keyof PersistedGridState>(
    key: K
  ): PersistedGridState[K] | undefined => {
    const state = loadState();
    return state?.[key];
  }, [loadState]);

  // Save specific property
  const saveProperty = useCallback(<K extends keyof PersistedGridState>(
    key: K,
    value: PersistedGridState[K]
  ) => {
    saveState({ [key]: value });
  }, [saveState]);

  return {
    storageKey,
    loadState,
    saveState,
    clearState,
    hasPersistedState,
    loadProperty,
    saveProperty,
  };
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get all persisted grid keys from localStorage
 */
export function getAllPersistedGridKeys(): string[] {
  if (typeof window === 'undefined') return [];
  
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(STORAGE_PREFIX)) {
      keys.push(key.replace(STORAGE_PREFIX, ''));
    }
  }
  return keys;
}

/**
 * Clear all persisted grid states
 */
export function clearAllPersistedGridStates(): void {
  if (typeof window === 'undefined') return;
  
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(STORAGE_PREFIX)) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((key) => localStorage.removeItem(key));
}

/**
 * Export all grid states (for backup/debugging)
 */
export function exportAllGridStates(): Record<string, PersistedGridState> {
  if (typeof window === 'undefined') return {};
  
  const states: Record<string, PersistedGridState> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(STORAGE_PREFIX)) {
      try {
        const stored = localStorage.getItem(key);
        if (stored) {
          const parsed = JSON.parse(stored);
          const gridName = key.replace(STORAGE_PREFIX, '');
          states[gridName] = parsed.state;
        }
      } catch {
        // Skip invalid entries
      }
    }
  }
  return states;
}

export default useGridPersistence;
