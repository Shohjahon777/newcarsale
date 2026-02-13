"use client";

/**
 * GridBody Component
 * 
 * Renders grid rows with EXPANDABLE action pattern:
 * - Action buttons are HIDDEN by default
 * - When user CLICKS a row, it expands to reveal action buttons BELOW
 * - Only one row can be expanded at a time
 * - Clean, professional enterprise look
 */

import React, { memo, useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown, Edit2, Trash2, Eye, MoreHorizontal } from 'lucide-react';
import { useGridContext } from './GridContext';
import { LoadingSpinner } from '../loading-spinner';
import { EmptyState } from '../empty-state';
import { cn } from '@/lib/utils';
import type { ColumnDef, RowSize, ActionDef } from '@/types';

// ============================================================================
// Styles
// ============================================================================

const bodyStyles = {
  row: {
    dark: {
      default: 'hover:bg-white/[0.03] border-white/[0.04]',
      selected: 'bg-blue-500/8 hover:bg-blue-500/12 border-blue-500/20',
      expanded: 'bg-white/[0.04] border-blue-500/30',
      striped: 'odd:bg-white/[0.01]',
    },
    light: {
      default: 'hover:bg-gray-50/80 border-gray-100/60',
      selected: 'bg-blue-50/60 hover:bg-blue-50/80 border-blue-200/60',
      expanded: 'bg-gray-50/60 border-blue-300/40',
      striped: 'odd:bg-gray-50/30',
    },
  },
  cell: {
    dark: 'text-gray-300 border-white/[0.03]',
    light: 'text-gray-700 border-gray-100/60',
  },
  actionBar: {
    dark: 'bg-white/[0.02] border-t border-white/[0.04]',
    light: 'bg-gray-50/60 border-t border-gray-200/40',
  },
  actionButton: {
    dark: {
      default: 'text-gray-300 hover:text-white hover:bg-gray-700 border-gray-600',
      primary: 'text-blue-400 hover:text-blue-300 hover:bg-blue-900/50 border-blue-600/50',
      danger: 'text-red-400 hover:text-red-300 hover:bg-red-900/50 border-red-600/50',
      success: 'text-green-400 hover:text-green-300 hover:bg-green-900/50 border-green-600/50',
    },
    light: {
      default: 'text-gray-600 hover:text-gray-900 hover:bg-gray-200 border-gray-300',
      primary: 'text-blue-600 hover:text-blue-800 hover:bg-blue-100 border-blue-300',
      danger: 'text-red-600 hover:text-red-800 hover:bg-red-100 border-red-300',
      success: 'text-green-600 hover:text-green-800 hover:bg-green-100 border-green-300',
    },
  },
};

const rowHeights: Record<RowSize, string> = {
  compact: 'min-h-[32px]',
  default: 'min-h-[40px]',
  comfortable: 'min-h-[48px]',
};

const cellPadding: Record<RowSize, string> = {
  compact: 'px-3 py-1',
  default: 'px-3 py-2',
  comfortable: 'px-3 py-3',
};

// ============================================================================
// Action Button Component
// ============================================================================

interface ActionButtonProps {
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'danger' | 'success';
  isDark: boolean;
  confirm?: boolean | string;
}

const ActionButton = memo(function ActionButton({
  label,
  icon: Icon,
  onClick,
  variant = 'default',
  isDark,
  confirm,
}: ActionButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (confirm && !isConfirming) {
      setIsConfirming(true);
      return;
    }
    
    setIsConfirming(false);
    onClick();
  }, [onClick, confirm, isConfirming]);

  const handleCancel = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsConfirming(false);
  }, []);

  if (isConfirming) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30">
        <span className="text-xs font-medium text-red-400">Удалить?</span>
        <button
          onClick={handleClick}
          className="px-2 py-0.5 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded transition-colors"
        >
          Да
        </button>
        <button
          onClick={handleCancel}
          className={cn(
            'px-2 py-0.5 text-xs font-medium rounded transition-colors',
            isDark ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-200'
          )}
        >
          Нет
        </button>
      </div>
    );
  }

  const buttonStyle = bodyStyles.actionButton[isDark ? 'dark' : 'light'][variant];

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium',
        'border transition-all duration-200',
        buttonStyle
      )}
    >
      {Icon && <Icon size={16} />}
      <span>{label}</span>
    </motion.button>
  );
});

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
  const formattedValue = useMemo(() => {
    if (column.render) {
      return column.render(row, value);
    }

    if (value === null || value === undefined) {
      return <span className="text-gray-500">—</span>;
    }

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

    if (column.asHtml) {
      // Special handling for color columns - render a nice color swatch
      if (column.asHtml === 'color') {
        const colorValue = String(value || '');
        if (colorValue) {
          return (
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-5 h-5 rounded-md border border-black/10 shadow-sm flex-shrink-0"
                style={{ backgroundColor: colorValue.startsWith('#') ? colorValue : `#${colorValue}` }}
              />
              <span className="text-[10px] font-mono opacity-70">{colorValue.toUpperCase()}</span>
            </div>
          );
        }
        return <span className="text-gray-500">—</span>;
      }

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
        column.onClick && 'cursor-pointer hover:text-blue-400 hover:underline',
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
// Expandable Row Component
// ============================================================================

interface RowProps {
  row: unknown;
  index: number;
  rowNumber: number;
  isSelected: boolean;
  isExpanded: boolean;
  onSelect: () => void;
  onToggleExpand: () => void;
  onRowDoubleClick?: (row: unknown) => void;
}

const Row = memo(function Row({
  row,
  index,
  rowNumber,
  isSelected,
  isExpanded,
  onSelect,
  onToggleExpand,
  onRowDoubleClick,
}: RowProps) {
  const ctx = useGridContext();
  const { isDark, schema, visibleColumns, rowSize } = ctx;

  // Click anywhere on row to expand (except checkbox)
  const handleRowClick = useCallback(
    (e: React.MouseEvent) => {
      // Don't toggle if clicking checkbox
      if ((e.target as HTMLElement).closest('input[type="checkbox"]')) {
        return;
      }
      onToggleExpand();
    },
    [onToggleExpand]
  );

  const handleDoubleClick = useCallback(() => {
    onRowDoubleClick?.(row);
  }, [row, onRowDoubleClick]);

  // Build action list from schema
  const actions = useMemo(() => {
    const actionsList: Array<{
      id: string;
      label: string;
      icon?: React.ComponentType<{ size?: number; className?: string }>;
      onClick: () => void;
      variant: 'default' | 'primary' | 'danger' | 'success';
      confirm?: boolean | string;
    }> = [];

    if (schema.actions?.view) {
      actionsList.push({
        id: 'view',
        label: schema.actions.view.label || 'Просмотр',
        icon: Eye,
        onClick: () => schema.actions?.view?.onClick?.(row),
        variant: 'default',
      });
    }

    if (schema.actions?.edit) {
      actionsList.push({
        id: 'edit',
        label: schema.actions.edit.label || 'Редактировать',
        icon: Edit2,
        onClick: () => schema.actions?.edit?.onClick?.(row),
        variant: 'primary',
      });
    }

    // Custom row actions
    schema.actions?.row?.forEach((action) => {
      if (action.show && !action.show(row)) return;
      
      actionsList.push({
        id: action.id,
        label: action.label,
        icon: action.icon,
        onClick: () => action.onClick(row),
        variant: (action.variant as 'default' | 'primary' | 'danger' | 'success') || 'default',
        confirm: action.confirm,
      });
    });

    if (schema.actions?.delete) {
      actionsList.push({
        id: 'delete',
        label: schema.actions.delete.label || 'Удалить',
        icon: Trash2,
        onClick: () => schema.actions?.delete?.onClick?.(row),
        variant: 'danger',
        confirm: schema.actions.delete.confirm !== false,
      });
    }

    return actionsList;
  }, [schema.actions, row]);

  const hasActions = actions.length > 0;
  const hasExpansion = schema.expandable && schema.expandRenderer;
  const customRowClass = schema.rowClassName?.(row);

  // Determine row style
  const rowStyle = isExpanded
    ? bodyStyles.row[isDark ? 'dark' : 'light'].expanded
    : isSelected
      ? bodyStyles.row[isDark ? 'dark' : 'light'].selected
      : bodyStyles.row[isDark ? 'dark' : 'light'].default;

  return (
    <div className={cn(
      'border-b transition-all duration-200',
      isDark ? 'border-gray-800/50' : 'border-gray-100'
    )}>
      {/* Main Row Content */}
      <motion.div
        initial={{ opacity: 0, x: -5 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.015, duration: 0.2 }}
        className={cn(
          'flex items-stretch cursor-pointer group transition-all duration-200',
          rowHeights[rowSize],
          bodyStyles.row[isDark ? 'dark' : 'light'].striped,
          rowStyle,
          customRowClass,
          hasActions && 'cursor-pointer'
        )}
        onClick={handleRowClick}
        onDoubleClick={handleDoubleClick}
      >
        {/* Checkbox */}
        {(schema.selectable && schema.selectable !== 'none') && (
          <div
            className={cn(
              'flex items-center justify-center gap-1 border-r flex-shrink-0',
              cellPadding[rowSize],
              isDark ? 'border-gray-800/30' : 'border-gray-100'
            )}
            style={{ width: 44 }}
          >
            {hasExpansion && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  ctx.toggleExpanded(ctx.getRowId(row));
                }}
                className={cn(
                  'p-0.5 rounded transition-colors',
                  isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                )}
              >
                {ctx.isExpanded(ctx.getRowId(row)) ? (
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
              onClick={(e) => e.stopPropagation()}
              className={cn(
                'rounded border-2 transition-colors cursor-pointer',
                isDark
                  ? 'border-white/[0.15] bg-white/[0.04] checked:bg-blue-600 checked:border-blue-600'
                  : 'border-gray-300 bg-white checked:bg-blue-600 checked:border-blue-600'
              )}
            />
          </div>
        )}

        {/* Row Number */}
        <div
          className={cn(
            'flex items-center justify-center text-[10px] font-mono border-r flex-shrink-0',
            cellPadding[rowSize],
            isDark ? 'text-gray-600 border-white/[0.03]' : 'text-gray-400 border-gray-100/60'
          )}
          style={{ width: 42, minWidth: 42 }}
        >
          {rowNumber}
        </div>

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

        {/* Expand indicator (chevron on the right) */}
        {hasActions && (
          <div
            className={cn(
              'flex items-center justify-center border-l flex-shrink-0 transition-transform',
              cellPadding[rowSize],
              isDark ? 'border-gray-800/30' : 'border-gray-100',
              isExpanded && 'rotate-90'
            )}
            style={{ width: 32 }}
          >
            <ChevronRight 
              size={14} 
              className={cn(
                'transition-all duration-200',
                isExpanded 
                  ? (isDark ? 'text-blue-400' : 'text-blue-600')
                  : (isDark ? 'text-gray-500' : 'text-gray-400')
              )} 
            />
          </div>
        )}
      </motion.div>

      {/* Expanded Action Bar - Shows when row is clicked */}
      <AnimatePresence>
        {isExpanded && hasActions && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div 
              className={cn(
                'flex items-center gap-3 px-4 py-3',
                bodyStyles.actionBar[isDark ? 'dark' : 'light']
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {actions.map((action) => (
                <ActionButton
                  key={action.id}
                  label={action.label}
                  icon={action.icon}
                  onClick={action.onClick}
                  variant={action.variant}
                  isDark={isDark}
                  confirm={action.confirm}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Expansion Content (if schema.expandRenderer is defined) */}
      <AnimatePresence>
        {ctx.isExpanded(ctx.getRowId(row)) && hasExpansion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              'overflow-hidden border-t',
              isDark ? 'bg-gray-900/50 border-gray-800' : 'bg-gray-50 border-gray-200'
            )}
          >
            <div className="p-4">{schema.expandRenderer!(row)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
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
  const { isDark, data, isLoading, error, selection, getRowId, schema, page, limit } = ctx;

  // Track which row is expanded (only one at a time)
  const [expandedRowId, setExpandedRowId] = useState<string | number | null>(null);

  const toggleExpand = useCallback((rowId: string | number) => {
    setExpandedRowId(prev => prev === rowId ? null : rowId);
  }, []);

  // Loading state — show skeleton rows for professional feel
  if (isLoading) {
    return (
      <div className="flex-grow overflow-hidden">
        {loadingState || (
          <div className="animate-pulse">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'flex items-center gap-3 px-4 border-b',
                  isDark ? 'border-white/[0.04]' : 'border-gray-100',
                  i % 2 === 0
                    ? isDark ? 'bg-white/[0.01]' : 'bg-gray-50/30'
                    : ''
                )}
                style={{ height: 40 }}
              >
                {/* Row number skeleton */}
                <div className={cn(
                  'w-6 h-3 rounded',
                  isDark ? 'bg-white/[0.06]' : 'bg-gray-200/60'
                )} />
                {/* Column skeletons */}
                {schema.columns.slice(0, 5).map((col, j) => (
                  <div
                    key={j}
                    className={cn(
                      'h-3 rounded',
                      isDark ? 'bg-white/[0.06]' : 'bg-gray-200/60'
                    )}
                    style={{
                      width: `${Math.min(col.width || 150, 200) * (0.5 + Math.random() * 0.5)}px`,
                      opacity: 1 - i * 0.08,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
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

  // Check if grid has actions (to enable expandable rows)
  const hasActions = !!(schema.actions?.view || schema.actions?.edit || schema.actions?.delete || (schema.actions?.row && schema.actions.row.length > 0));

  return (
    <div
      className={cn(
        'flex-grow overflow-auto scrollbar-hide',
        isDark ? 'bg-transparent' : 'bg-white'
      )}
    >
      {data.map((row, index) => {
        const id = getRowId(row);
        const rowNumber = (page - 1) * limit + index + 1;
        return (
          <Row
            key={id}
            row={row}
            index={index}
            rowNumber={rowNumber}
            isSelected={selection.isSelected(id)}
            isExpanded={expandedRowId === id}
            onSelect={() => selection.toggle(id)}
            onToggleExpand={() => hasActions && toggleExpand(id)}
            onRowDoubleClick={onRowDoubleClick}
          />
        );
      })}
    </div>
  );
});
