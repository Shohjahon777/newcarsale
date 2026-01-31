"use client";

import React, { memo, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useGridContext } from './GridContext';
import { RowActions } from './RowActions';
import { LoadingSpinner } from '../loading-spinner';
import { EmptyState } from '../empty-state';
import { cn } from '@/lib/utils';
import type { ColumnDef, RowSize } from '@/types';

// ============================================================================
// Styles
// ============================================================================

const bodyStyles = {
  row: {
    dark: {
      default: 'hover:bg-gray-800/30',
      selected: 'bg-purple-500/10 hover:bg-purple-500/15',
      striped: 'odd:bg-gray-900/30',
    },
    light: {
      default: 'hover:bg-gray-50',
      selected: 'bg-purple-50 hover:bg-purple-100/50',
      striped: 'odd:bg-gray-50/50',
    },
  },
  cell: {
    dark: 'text-gray-300 border-gray-800/30',
    light: 'text-gray-700 border-gray-100',
  },
};

const rowHeights: Record<RowSize, string> = {
  compact: 'h-8',
  default: 'h-10',
  comfortable: 'h-12',
};

const cellPadding: Record<RowSize, string> = {
  compact: 'px-3 py-1',
  default: 'px-3 py-2',
  comfortable: 'px-3 py-3',
};

// ============================================================================
// Cell Renderer
// ============================================================================

interface CellProps {
  column: ColumnDef<unknown>;
  row: unknown;
  value: unknown;
  isDark: boolean;
  rowSize: RowSize;
}

const Cell = memo(function Cell({
  column,
  row,
  value,
  isDark,
  rowSize,
}: CellProps) {
  // Format value based on column config
  const formattedValue = useMemo(() => {
    if (column.render) {
      return column.render(row, value);
    }

    if (value === null || value === undefined) {
      return <span className="text-gray-500">—</span>;
    }

    // Format based on type
    if (column.format === 'amount' || column.format === 'number') {
      const num = typeof value === 'number' ? value : parseFloat(String(value));
      if (!isNaN(num)) {
        return new Intl.NumberFormat('ru-RU', {
          minimumFractionDigits: column.scale || 0,
          maximumFractionDigits: column.scale || 2,
        }).format(num);
      }
    }

    if (column.format === 'percent') {
      const num = typeof value === 'number' ? value : parseFloat(String(value));
      if (!isNaN(num)) {
        return `${num.toFixed(column.scale || 1)}%`;
      }
    }

    if (column.format === 'date' && value) {
      try {
        return new Date(String(value)).toLocaleDateString('ru-RU');
      } catch {
        return String(value);
      }
    }

    if (column.format === 'datetime' && value) {
      try {
        return new Date(String(value)).toLocaleString('ru-RU');
      } catch {
        return String(value);
      }
    }

    if (column.format === 'boolean') {
      return value ? '✓' : '✗';
    }

    // HTML content
    if (column.asHtml) {
      const htmlField = typeof column.asHtml === 'string' ? column.asHtml : column.name;
      const htmlValue = (row as Record<string, unknown>)[htmlField];
      if (htmlValue) {
        return (
          <div
            dangerouslySetInnerHTML={{ __html: String(htmlValue) }}
            className="[&>span]:inline-flex [&>span]:px-2 [&>span]:py-0.5 [&>span]:rounded-full [&>span]:text-[10px] [&>span]:font-medium"
          />
        );
      }
    }

    return String(value);
  }, [column, row, value]);

  // Cell click handler
  const handleClick = useCallback(() => {
    if (column.onClick) {
      column.onClick(row, value);
    }
  }, [column, row, value]);

  return (
    <div
      className={cn(
        'flex items-center text-xs font-medium truncate border-r last:border-r-0 transition-colors',
        cellPadding[rowSize],
        bodyStyles.cell[isDark ? 'dark' : 'light'],
        column.onClick && 'cursor-pointer hover:text-purple-400 hover:underline',
        column.align === 'right' && 'justify-end',
        column.align === 'center' && 'justify-center',
        typeof column.cellClassName === 'function'
          ? column.cellClassName(row, value)
          : column.cellClassName
      )}
      style={{
        width: column.width || 'auto',
        minWidth: column.minWidth || 60,
        maxWidth: column.maxWidth,
        flex: column.width ? '0 0 auto' : '1 1 auto',
      }}
      onClick={column.onClick ? handleClick : undefined}
    >
      {formattedValue}
    </div>
  );
});

// ============================================================================
// Row Component
// ============================================================================

interface RowProps {
  row: unknown;
  index: number;
  isSelected: boolean;
  isExpanded: boolean;
  onSelect: () => void;
  onExpand: () => void;
  onRowClick?: (row: unknown) => void;
  onRowDoubleClick?: (row: unknown) => void;
}

const Row = memo(function Row({
  row,
  index,
  isSelected,
  isExpanded,
  onSelect,
  onExpand,
  onRowClick,
  onRowDoubleClick,
}: RowProps) {
  const ctx = useGridContext();
  const { isDark, schema, visibleColumns, rowSize } = ctx;

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      // Don't trigger row click if clicking on a checkbox or action button
      if ((e.target as HTMLElement).closest('input, button')) {
        return;
      }
      onRowClick?.(row);
    },
    [row, onRowClick]
  );

  const handleDoubleClick = useCallback(() => {
    onRowDoubleClick?.(row);
  }, [row, onRowDoubleClick]);

  const hasActions = schema.actions?.row && schema.actions.row.length > 0;
  const hasExpansion = schema.expandable && schema.expandRenderer;

  // Get custom row class
  const customRowClass = schema.rowClassName?.(row);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -5 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.02, duration: 0.2 }}
        className={cn(
          'flex items-stretch group transition-colors',
          rowHeights[rowSize],
          bodyStyles.row[isDark ? 'dark' : 'light'].striped,
          isSelected
            ? bodyStyles.row[isDark ? 'dark' : 'light'].selected
            : bodyStyles.row[isDark ? 'dark' : 'light'].default,
          customRowClass
        )}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        {/* Expansion Toggle + Checkbox */}
        {(schema.selectable && schema.selectable !== 'none') && (
          <div
            className={cn(
              'flex items-center justify-center gap-1 border-r',
              cellPadding[rowSize],
              isDark ? 'border-gray-800/30' : 'border-gray-100'
            )}
            style={{ width: 44 }}
          >
            {hasExpansion && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand();
                }}
                className={cn(
                  'p-0.5 rounded transition-colors',
                  isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                )}
              >
                {isExpanded ? (
                  <ChevronDown size={12} className="text-gray-500" />
                ) : (
                  <ChevronRight size={12} className="text-gray-500" />
                )}
              </button>
            )}
            <input
              type="checkbox"
              checked={isSelected}
              onChange={onSelect}
              className={cn(
                'rounded border-2 transition-colors cursor-pointer',
                isDark
                  ? 'border-gray-600 bg-gray-800 checked:bg-purple-600 checked:border-purple-600'
                  : 'border-gray-300 bg-white checked:bg-purple-600 checked:border-purple-600'
              )}
            />
          </div>
        )}

        {/* Data Cells */}
        {visibleColumns.map((column) => {
          const value = (row as Record<string, unknown>)[column.name];
          return (
            <Cell
              key={column.name}
              column={column as ColumnDef<unknown>}
              row={row}
              value={value}
              isDark={isDark}
              rowSize={rowSize}
            />
          );
        })}

        {/* Action Buttons */}
        {hasActions && (
          <div
            className={cn(
              'flex items-center justify-center border-l',
              cellPadding[rowSize],
              isDark ? 'border-gray-800/30' : 'border-gray-100'
            )}
            style={{ width: 80 }}
          >
            <RowActions row={row} />
          </div>
        )}
      </motion.div>

      {/* Expansion Content */}
      <AnimatePresence>
        {isExpanded && hasExpansion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              'overflow-hidden border-b',
              isDark ? 'bg-gray-900/50 border-gray-800' : 'bg-gray-50 border-gray-200'
            )}
          >
            <div className="p-4">{schema.expandRenderer!(row)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

// ============================================================================
// Main GridBody Component
// ============================================================================

interface GridBodyProps {
  emptyState?: React.ReactNode;
  loadingState?: React.ReactNode;
  onRowClick?: (row: unknown) => void;
  onRowDoubleClick?: (row: unknown) => void;
}

export const GridBody = memo(function GridBody({
  emptyState,
  loadingState,
  onRowClick,
  onRowDoubleClick,
}: GridBodyProps) {
  const ctx = useGridContext();
  const { isDark, data, isLoading, error, selection, getRowId } = ctx;

  // Loading state
  if (isLoading) {
    return (
      <div className="flex-grow flex items-center justify-center p-8">
        {loadingState || <LoadingSpinner />}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex-grow flex items-center justify-center p-8">
        <EmptyState
          variant="error"
          title="Ошибка загрузки"
          description={error.message || 'Не удалось загрузить данные'}
        />
      </div>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    return (
      <div className="flex-grow flex items-center justify-center p-8">
        {emptyState || (
          <EmptyState
            variant="no-results"
            title="Нет данных"
            description="Попробуйте изменить параметры фильтрации"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex-grow overflow-auto scrollbar-hide',
        isDark ? 'bg-transparent' : 'bg-white'
      )}
    >
      {data.map((row, index) => {
        const id = getRowId(row);
        return (
          <Row
            key={id}
            row={row}
            index={index}
            isSelected={selection.isSelected(id)}
            isExpanded={ctx.isExpanded(id)}
            onSelect={() => selection.toggle(id)}
            onExpand={() => ctx.toggleExpanded(id)}
            onRowClick={onRowClick}
            onRowDoubleClick={onRowDoubleClick}
          />
        );
      })}
    </div>
  );
});
