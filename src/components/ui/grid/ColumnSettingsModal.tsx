"use client";

/**
 * ColumnSettingsModal Component
 * 
 * Professional two-panel column configuration modal.
 * Matches the old Biruni grid_setting.html functionality.
 * 
 * Features:
 * - Two-panel layout (Visible ↔ Available)
 * - Drag-and-drop reordering
 * - Column width adjustment
 * - Searchable fields configuration
 * - Persist to localStorage
 * - Reset to schema default
 */

import React, { memo, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
  X,
  GripVertical,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Search,
  Check,
} from 'lucide-react';
import { useGridContext } from './GridContext';
import { Button } from '../button';
import { cn } from '@/lib/utils';

// ============================================================================
// Styles
// ============================================================================

const modalStyles = {
  overlay: 'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm',
  container: {
    dark: 'bg-gray-900 border-gray-700',
    light: 'bg-white border-gray-200',
  },
  panel: {
    dark: 'bg-gray-800/50 border-gray-700',
    light: 'bg-gray-50 border-gray-200',
  },
  item: {
    dark: 'bg-white/[0.03] border-white/[0.06] hover:border-blue-500/30',
    light: 'bg-white/80 border-gray-200/60 hover:border-blue-400',
  },
  itemSelected: {
    dark: 'border-blue-500/40 bg-blue-500/10',
    light: 'border-blue-400 bg-blue-50',
  },
};

// ============================================================================
// Types
// ============================================================================

interface ColumnItem {
  name: string;
  label: string;
  visible: boolean;
  width?: number;
  searchable?: boolean;
  order: number;
}

// ============================================================================
// Column List Item
// ============================================================================

interface ColumnListItemProps {
  column: ColumnItem;
  isSelected: boolean;
  onSelect: () => void;
  isDark: boolean;
  showWidth?: boolean;
  onWidthChange?: (width: number) => void;
}

const ColumnListItem = memo(function ColumnListItem({
  column,
  isSelected,
  onSelect,
  isDark,
  showWidth,
  onWidthChange,
}: ColumnListItemProps) {
  return (
    <Reorder.Item
      value={column}
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg border cursor-grab active:cursor-grabbing transition-all',
        isSelected
          ? modalStyles.itemSelected[isDark ? 'dark' : 'light']
          : modalStyles.item[isDark ? 'dark' : 'light']
      )}
      onClick={onSelect}
    >
      <GripVertical size={14} className="text-gray-500 flex-shrink-0" />
      
      <span className={cn(
        'flex-grow text-sm truncate',
        isDark ? 'text-gray-200' : 'text-gray-700'
      )}>
        {column.label}
      </span>

      {showWidth && (
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={column.width || 100}
            onChange={(e) => onWidthChange?.(parseInt(e.target.value) || 100)}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'w-14 px-1 py-0.5 text-xs rounded border text-center',
              isDark
                ? 'bg-gray-700 border-gray-600 text-gray-300'
                : 'bg-white border-gray-300 text-gray-700'
            )}
            min={50}
            max={500}
          />
          <span className="text-[10px] text-gray-500">px</span>
        </div>
      )}
    </Reorder.Item>
  );
});

// ============================================================================
// Available Column Item (Simpler, no drag)
// ============================================================================

interface AvailableColumnItemProps {
  column: ColumnItem;
  onClick: () => void;
  isDark: boolean;
}

const AvailableColumnItem = memo(function AvailableColumnItem({
  column,
  onClick,
  isDark,
}: AvailableColumnItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-left',
        modalStyles.item[isDark ? 'dark' : 'light']
      )}
    >
      <span className={cn(
        'flex-grow text-sm truncate',
        isDark ? 'text-gray-400' : 'text-gray-600'
      )}>
        {column.label}
      </span>
      <ChevronLeft size={14} className="text-gray-500" />
    </button>
  );
});

// ============================================================================
// Main ColumnSettingsModal Component
// ============================================================================

interface ColumnSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ColumnSettingsModal = memo(function ColumnSettingsModal({
  isOpen,
  onClose,
}: ColumnSettingsModalProps) {
  const ctx = useGridContext();
  const { isDark, schema, columnStates } = ctx;

  // Local state for editing (only saved on Apply)
  const [localColumns, setLocalColumns] = useState<ColumnItem[]>([]);
  const [searchableFields, setSearchableFields] = useState<Set<string>>(new Set());
  const [selectedColumn, setSelectedColumn] = useState<string | null>(null);

  // Initialize local state when modal opens
  React.useEffect(() => {
    if (isOpen) {
      const columns: ColumnItem[] = columnStates.map((state) => {
        const col = schema.columns.find((c) => c.name === state.name);
        return {
          name: state.name,
          label: col?.label || state.name,
          visible: state.visible,
          width: state.width,
          searchable: col?.searchable,
          order: state.order,
        };
      }).sort((a, b) => a.order - b.order);
      
      setLocalColumns(columns);
      
      // Initialize searchable fields
      const searchable = new Set<string>();
      schema.columns.forEach((col) => {
        if (col.searchable) {
          searchable.add(col.name);
        }
      });
      setSearchableFields(searchable);
      setSelectedColumn(null);
    }
  }, [isOpen, columnStates, schema.columns]);

  // Split into visible and available columns
  const visibleColumns = useMemo(
    () => localColumns.filter((c) => c.visible),
    [localColumns]
  );

  const availableColumns = useMemo(
    () => localColumns.filter((c) => !c.visible),
    [localColumns]
  );

  // Handle reorder in visible panel
  const handleReorder = useCallback((newOrder: ColumnItem[]) => {
    setLocalColumns((prev) => {
      const hidden = prev.filter((c) => !c.visible);
      const updated = newOrder.map((col, idx) => ({ ...col, order: idx }));
      return [...updated, ...hidden.map((c, idx) => ({ ...c, order: newOrder.length + idx }))];
    });
  }, []);

  // Move column from available to visible
  const handleAddColumn = useCallback((name: string) => {
    setLocalColumns((prev) => 
      prev.map((c) => c.name === name ? { ...c, visible: true } : c)
    );
  }, []);

  // Move column from visible to available
  const handleRemoveColumn = useCallback((name: string) => {
    setLocalColumns((prev) =>
      prev.map((c) => c.name === name ? { ...c, visible: false } : c)
    );
    if (selectedColumn === name) {
      setSelectedColumn(null);
    }
  }, [selectedColumn]);

  // Update column width
  const handleWidthChange = useCallback((name: string, width: number) => {
    setLocalColumns((prev) =>
      prev.map((c) => c.name === name ? { ...c, width } : c)
    );
  }, []);

  // Toggle searchable field
  const handleToggleSearchable = useCallback((name: string) => {
    setSearchableFields((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }, []);

  // Apply changes
  const handleApply = useCallback(() => {
    // Update column states
    const newStates = localColumns.map((col, idx) => ({
      name: col.name,
      visible: col.visible,
      width: col.width,
      order: idx,
    }));
    ctx.setColumnStates(newStates);
    onClose();
  }, [localColumns, ctx, onClose]);

  // Reset to default
  const handleReset = useCallback(() => {
    ctx.resetColumns();
    onClose();
  }, [ctx, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={modalStyles.overlay}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[80vh] overflow-hidden',
            'rounded-xl border shadow-2xl',
            modalStyles.container[isDark ? 'dark' : 'light']
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className={cn(
            'flex items-center justify-between px-6 py-4 border-b',
            isDark ? 'border-gray-800' : 'border-gray-200'
          )}>
            <h2 className={cn(
              'text-lg font-semibold',
              isDark ? 'text-white' : 'text-gray-900'
            )}>
              Настройка колонок
            </h2>
            <button
              onClick={onClose}
              className={cn(
                'p-2 rounded-lg transition-colors',
                isDark
                  ? 'text-gray-400 hover:text-white hover:bg-gray-800'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              )}
            >
              <X size={18} />
            </button>
          </div>

          {/* Content */}
          <div className="flex gap-4 p-6 overflow-hidden" style={{ height: 'calc(80vh - 140px)' }}>
            {/* Left Panel - Visible Columns */}
            <div className="flex-1 flex flex-col min-w-0">
              <div className="flex items-center justify-between mb-3">
                <h3 className={cn(
                  'text-sm font-medium',
                  isDark ? 'text-gray-300' : 'text-gray-700'
                )}>
                  Видимые колонки ({visibleColumns.length})
                </h3>
              </div>
              
              <div className={cn(
                'flex-1 rounded-lg border p-2 overflow-auto',
                modalStyles.panel[isDark ? 'dark' : 'light']
              )}>
                <Reorder.Group
                  axis="y"
                  values={visibleColumns}
                  onReorder={handleReorder}
                  className="space-y-1"
                >
                  {visibleColumns.map((column) => (
                    <ColumnListItem
                      key={column.name}
                      column={column}
                      isSelected={selectedColumn === column.name}
                      onSelect={() => setSelectedColumn(column.name)}
                      isDark={isDark}
                      showWidth
                      onWidthChange={(width) => handleWidthChange(column.name, width)}
                    />
                  ))}
                </Reorder.Group>

                {visibleColumns.length === 0 && (
                  <div className="flex items-center justify-center h-full text-sm text-gray-500">
                    Нет видимых колонок
                  </div>
                )}
              </div>
            </div>

            {/* Center - Move Buttons */}
            <div className="flex flex-col items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={!selectedColumn || !visibleColumns.find(c => c.name === selectedColumn)}
                onClick={() => selectedColumn && handleRemoveColumn(selectedColumn)}
                className="w-10 h-10 p-0"
              >
                <ChevronRight size={18} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={!selectedColumn || !availableColumns.find(c => c.name === selectedColumn)}
                onClick={() => selectedColumn && handleAddColumn(selectedColumn)}
                className="w-10 h-10 p-0"
              >
                <ChevronLeft size={18} />
              </Button>
            </div>

            {/* Right Panel - Available Columns */}
            <div className="flex-1 flex flex-col min-w-0">
              <div className="flex items-center justify-between mb-3">
                <h3 className={cn(
                  'text-sm font-medium',
                  isDark ? 'text-gray-300' : 'text-gray-700'
                )}>
                  Доступные колонки ({availableColumns.length})
                </h3>
              </div>
              
              <div className={cn(
                'flex-1 rounded-lg border p-2 overflow-auto',
                modalStyles.panel[isDark ? 'dark' : 'light']
              )}>
                <div className="space-y-1">
                  {availableColumns.map((column) => (
                    <AvailableColumnItem
                      key={column.name}
                      column={column}
                      onClick={() => handleAddColumn(column.name)}
                      isDark={isDark}
                    />
                  ))}
                </div>

                {availableColumns.length === 0 && (
                  <div className="flex items-center justify-center h-full text-sm text-gray-500">
                    Все колонки отображены
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Searchable Fields Section */}
          <div className={cn(
            'px-6 py-3 border-t',
            isDark ? 'border-gray-800 bg-gray-800/30' : 'border-gray-200 bg-gray-50'
          )}>
            <div className="flex items-center gap-2 mb-2">
              <Search size={14} className="text-gray-500" />
              <span className={cn(
                'text-sm font-medium',
                isDark ? 'text-gray-300' : 'text-gray-700'
              )}>
                Поля для поиска
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {visibleColumns.map((col) => (
                <button
                  key={col.name}
                  onClick={() => handleToggleSearchable(col.name)}
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-1 rounded text-xs border transition-colors',
                    searchableFields.has(col.name)
                      ? isDark
                        ? 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                        : 'bg-blue-50 border-blue-200 text-blue-700'
                      : isDark
                        ? 'bg-gray-800 border-gray-700 text-gray-400 hover:text-gray-300'
                        : 'bg-white border-gray-200 text-gray-500 hover:text-gray-700'
                  )}
                >
                  {searchableFields.has(col.name) && <Check size={12} />}
                  {col.label}
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className={cn(
            'flex items-center justify-between px-6 py-4 border-t',
            isDark ? 'border-gray-800' : 'border-gray-200'
          )}>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="gap-1"
            >
              <RotateCcw size={14} />
              Сбросить
            </Button>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>
                Отмена
              </Button>
              <Button size="sm" onClick={handleApply}>
                Применить
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
});

export default ColumnSettingsModal;
