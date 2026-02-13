"use client";

import React, { useState, useCallback, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown, Search, X, GripVertical } from 'lucide-react';
import { useGridContext } from './GridContext';
import { cn } from '@/lib/utils';
import type { ColumnDef } from '@/types';

// ============================================================================
// Styles
// ============================================================================

const headerStyles = {
  container: {
    dark: 'bg-white/[0.02] border-white/[0.04]',
    light: 'bg-gray-50/60 border-gray-200/40',
  },
  cell: {
    dark: 'text-gray-500 hover:text-gray-300',
    light: 'text-gray-400 hover:text-gray-600',
  },
  sortActive: {
    dark: 'text-blue-400',
    light: 'text-blue-600',
  },
  searchInput: {
    dark: 'bg-white/[0.04] border-white/[0.08] text-gray-200 placeholder-gray-500 focus:border-blue-500/50',
    light: 'bg-white/80 border-gray-200/80 text-gray-900 placeholder-gray-400 focus:border-blue-400',
  },
  resizeHandle: {
    dark: 'bg-white/[0.06] hover:bg-blue-500',
    light: 'bg-gray-200 hover:bg-blue-500',
  },
};

// ============================================================================
// Header Cell Component
// ============================================================================

interface HeaderCellProps<T> {
  column: ColumnDef<T>;
  isDark: boolean;
  sortDirection: 'asc' | 'desc' | null;
  onSort: () => void;
  onResize: (width: number) => void;
  searchValue: string;
  onSearch: (value: string) => void;
  showColumnSearch: boolean;
  resizable: boolean;
  style?: React.CSSProperties;
}

const HeaderCell = memo(function HeaderCell<T>({
  column,
  isDark,
  sortDirection,
  onSort,
  onResize,
  searchValue,
  onSearch,
  showColumnSearch,
  resizable,
  style,
}: HeaderCellProps<T>) {
  const [isResizing, setIsResizing] = useState(false);
  const cellRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);

  // Resize handlers
  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    startXRef.current = e.clientX;
    startWidthRef.current = cellRef.current?.offsetWidth || 100;

    const handleMouseMove = (e: MouseEvent) => {
      const diff = e.clientX - startXRef.current;
      const newWidth = Math.max(50, startWidthRef.current + diff);
      onResize(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [onResize]);

  const isSortable = column.sortable !== false;
  const isFilterable = column.filterable !== false && column.searchable;

  return (
    <div
      ref={cellRef}
      className={cn(
        'relative flex flex-col px-3 py-2 select-none',
        'border-r last:border-r-0',
        isDark ? 'border-gray-800/50' : 'border-gray-200/50'
      )}
      style={style}
    >
      {/* Header Label + Sort */}
      <div
        className={cn(
          'flex items-center gap-1.5 cursor-pointer transition-colors',
          isSortable && headerStyles.cell[isDark ? 'dark' : 'light'],
          sortDirection && headerStyles.sortActive[isDark ? 'dark' : 'light']
        )}
        onClick={isSortable ? onSort : undefined}
      >
        {/* Custom header renderer */}
        {column.headerRender ? (
          column.headerRender()
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-wider truncate">
            {column.label}
          </span>
        )}

        {/* Sort Indicator */}
        {isSortable && sortDirection && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-shrink-0"
          >
            {sortDirection === 'asc' ? (
              <ArrowUp size={12} />
            ) : (
              <ArrowDown size={12} />
            )}
          </motion.div>
        )}
      </div>

      {/* Column Search Input */}
      <AnimatePresence>
        {showColumnSearch && isFilterable && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 relative"
          >
            <Search
              size={10}
              className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Фильтр..."
              value={searchValue}
              onChange={(e) => onSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                'w-full pl-6 pr-6 py-1 rounded text-[10px] border outline-none transition-colors',
                headerStyles.searchInput[isDark ? 'dark' : 'light']
              )}
            />
            {searchValue && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSearch('');
                }}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-0.5 text-gray-500 hover:text-gray-300"
              >
                <X size={10} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resize Handle */}
      {resizable && (
        <div
          className={cn(
            'absolute right-0 top-0 h-full w-1 cursor-col-resize transition-colors',
            headerStyles.resizeHandle[isDark ? 'dark' : 'light'],
            isResizing && 'bg-blue-500'
          )}
          onMouseDown={handleResizeStart}
        />
      )}
    </div>
  );
});

// ============================================================================
// Main GridHeader Component
// ============================================================================

export const GridHeader = memo(function GridHeader() {
  const ctx = useGridContext();
  const { isDark, schema, visibleColumns } = ctx;
  const [showColumnSearch, setShowColumnSearch] = useState(false);

  // Toggle column search
  const toggleColumnSearch = useCallback(() => {
    setShowColumnSearch((prev) => !prev);
    if (showColumnSearch) {
      ctx.clearColumnSearch();
    }
  }, [showColumnSearch, ctx]);

  // Check if grid body will show expand chevron (aligns header with body)
  const hasExpandableActions = !!(
    schema.actions?.view ||
    schema.actions?.edit ||
    schema.actions?.delete ||
    (schema.actions?.row && schema.actions.row.length > 0)
  );

  return (
    <div
      className={cn(
        'flex-shrink-0 sticky top-0 z-10 border-b backdrop-blur-sm',
        headerStyles.container[isDark ? 'dark' : 'light']
      )}
    >
      <div className="flex items-stretch">
        {/* Checkbox Column */}
        {schema.selectable && schema.selectable !== 'none' && (
          <div
            className={cn(
              'flex items-center justify-center px-3 py-2 border-r',
              isDark ? 'border-gray-800/50' : 'border-gray-200/50'
            )}
            style={{ width: 44 }}
          >
            {schema.selectable === 'multi' && (
              <input
                type="checkbox"
                checked={ctx.selection.size > 0 && ctx.selection.size === ctx.data.length}
                onChange={() => ctx.selection.toggleAll()}
                className={cn(
                  'rounded border-2 transition-colors cursor-pointer',
                  isDark
                    ? 'border-white/[0.15] bg-white/[0.04] checked:bg-blue-600 checked:border-blue-600'
                    : 'border-gray-300 bg-white checked:bg-blue-600 checked:border-blue-600'
                )}
              />
            )}
          </div>
        )}

        {/* Row Number Column */}
        <div
          className={cn(
            'flex items-center justify-center px-2 py-2 border-r',
            isDark ? 'border-gray-800/50' : 'border-gray-200/50'
          )}
          style={{ width: 42, minWidth: 42 }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">#</span>
        </div>

        {/* Data Columns */}
        {visibleColumns.map((column) => (
          <HeaderCell
            key={column.name}
            column={column}
            isDark={isDark}
            sortDirection={ctx.getSortDirection(column.sortBy || column.name)}
            onSort={() => ctx.toggleSort(column.sortBy || column.name)}
            onResize={(width) => ctx.resizeColumn(column.name, width)}
            searchValue={ctx.columnSearchValues[column.name]?.value || ''}
            onSearch={(value) => ctx.setColumnSearch(column.name, value)}
            showColumnSearch={showColumnSearch}
            resizable={schema.resizable !== false}
            style={{
              width: column.width || 'auto',
              minWidth: column.minWidth || 60,
              maxWidth: column.maxWidth,
              flex: column.width ? '0 0 auto' : '1 1 auto',
            }}
          />
        ))}

        {/* Expand chevron spacer (aligns with body's chevron column) */}
        {hasExpandableActions && (
          <div
            className={cn(
              'flex items-center justify-center border-l flex-shrink-0',
              isDark ? 'border-gray-800/50' : 'border-gray-200/50'
            )}
            style={{ width: 32 }}
          />
        )}
      </div>

      {/* Column Search Toggle Button */}
      {schema.columns.some((c) => c.searchable) && (
        <button
          onClick={toggleColumnSearch}
          className={cn(
            'absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded transition-colors',
            showColumnSearch
              ? isDark
                ? 'bg-blue-500/10 text-blue-400'
                : 'bg-blue-50 text-blue-600'
              : isDark
                ? 'text-gray-600 hover:text-gray-400'
                : 'text-gray-400 hover:text-gray-600'
          )}
          title={showColumnSearch ? 'Скрыть поиск по колонкам' : 'Поиск по колонкам'}
        >
          <Search size={12} />
        </button>
      )}
    </div>
  );
});
