"use client";

/**
 * ExpandableRow Component
 * 
 * A professional grid row that expands on click to reveal action buttons.
 * This provides a cleaner UX than showing buttons directly in the row.
 * 
 * Features:
 * - Smooth expand/collapse animation
 * - Action buttons appear in a dedicated action bar
 * - Supports keyboard navigation
 * - Maintains row selection state
 */

import React, { memo, useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Edit2, Trash2, Eye, MoreHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ActionDef } from '@/types';

// ============================================================================
// Types
// ============================================================================

interface ExpandableRowProps<T> {
  row: T;
  rowIndex: number;
  columns: Array<{
    name: string;
    render?: (value: unknown, row: T) => React.ReactNode;
    width?: number | string;
    align?: 'left' | 'center' | 'right';
  }>;
  actions?: {
    view?: { label?: string; onClick?: (row: T) => void };
    edit?: { label?: string; onClick?: (row: T) => void };
    delete?: { label?: string; onClick?: (row: T) => void; confirm?: boolean };
    row?: ActionDef<T>[];
  };
  isSelected?: boolean;
  onSelect?: (row: T, selected: boolean) => void;
  onDoubleClick?: (row: T) => void;
  isDark?: boolean;
  getRowId?: (row: T) => string | number;
  expandedRowId?: string | number | null;
  onExpandChange?: (rowId: string | number | null) => void;
}

// ============================================================================
// Styles
// ============================================================================

const styles = {
  row: {
    dark: {
      default: 'bg-white/[0.01] hover:bg-white/[0.03] border-white/[0.04]',
      selected: 'bg-blue-500/8 border-blue-500/20',
      expanded: 'bg-white/[0.04] border-blue-500/30',
    },
    light: {
      default: 'bg-white/60 hover:bg-gray-50/80 border-gray-100/60',
      selected: 'bg-blue-50/60 border-blue-200/60',
      expanded: 'bg-gray-50/60 border-blue-300/40',
    },
  },
  actionBar: {
    dark: 'bg-white/[0.02] border-t border-white/[0.04]',
    light: 'bg-gray-50/60 border-t border-gray-200/40',
  },
  actionButton: {
    dark: {
      default: 'text-gray-300 hover:text-white hover:bg-white/[0.06] border-white/[0.1]',
      primary: 'text-blue-300 hover:text-blue-100 hover:bg-blue-800/30 border-blue-600/30',
      danger: 'text-red-400 hover:text-red-200 hover:bg-red-900/30 border-red-600/30',
      success: 'text-green-400 hover:text-green-200 hover:bg-green-900/30 border-green-600/30',
    },
    light: {
      default: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 border-gray-300/60',
      primary: 'text-blue-600 hover:text-blue-800 hover:bg-blue-100 border-blue-300/60',
      danger: 'text-red-600 hover:text-red-800 hover:bg-red-100 border-red-300/60',
      success: 'text-green-600 hover:text-green-800 hover:bg-green-100 border-green-300/60',
    },
  },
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
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30"
      >
        <span className="text-xs font-medium text-red-400">Подтвердить?</span>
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
      </motion.div>
    );
  }

  const buttonStyle = styles.actionButton[isDark ? 'dark' : 'light'][variant];

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium',
        'border transition-all duration-200 shadow-sm',
        buttonStyle
      )}
    >
      {Icon && <Icon size={16} />}
      <span>{label}</span>
    </motion.button>
  );
});

// ============================================================================
// Main Component
// ============================================================================

function ExpandableRowInner<T>({
  row,
  rowIndex,
  columns,
  actions,
  isSelected = false,
  onSelect,
  onDoubleClick,
  isDark = false,
  getRowId,
  expandedRowId,
  onExpandChange,
}: ExpandableRowProps<T>) {
  const rowRef = useRef<HTMLDivElement>(null);
  const rowId = getRowId ? getRowId(row) : rowIndex;
  const isExpanded = expandedRowId === rowId;
  
  // Build actions list
  const actionsList: Array<{
    id: string;
    label: string;
    icon?: React.ComponentType<{ size?: number; className?: string }>;
    onClick: () => void;
    variant: 'default' | 'primary' | 'danger' | 'success';
    confirm?: boolean | string;
  }> = [];

  if (actions?.view) {
    actionsList.push({
      id: 'view',
      label: actions.view.label || 'Просмотр',
      icon: Eye,
      onClick: () => actions.view?.onClick?.(row),
      variant: 'default',
    });
  }

  if (actions?.edit) {
    actionsList.push({
      id: 'edit',
      label: actions.edit.label || 'Редактировать',
      icon: Edit2,
      onClick: () => actions.edit?.onClick?.(row),
      variant: 'primary',
    });
  }

  // Custom row actions
  actions?.row?.forEach((action) => {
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

  if (actions?.delete) {
    actionsList.push({
      id: 'delete',
      label: actions.delete.label || 'Удалить',
      icon: Trash2,
      onClick: () => actions.delete?.onClick?.(row),
      variant: 'danger',
      confirm: actions.delete.confirm !== false,
    });
  }

  const handleRowClick = useCallback((e: React.MouseEvent) => {
    // Toggle expansion
    if (actionsList.length > 0) {
      onExpandChange?.(isExpanded ? null : rowId);
    }
  }, [actionsList.length, isExpanded, rowId, onExpandChange]);

  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onDoubleClick?.(row);
  }, [onDoubleClick, row]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onExpandChange?.(isExpanded ? null : rowId);
    }
    if (e.key === 'Escape' && isExpanded) {
      onExpandChange?.(null);
    }
  }, [isExpanded, rowId, onExpandChange]);

  const handleCollapseClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onExpandChange?.(null);
  }, [onExpandChange]);

  // Determine row style
  const rowStyle = isExpanded 
    ? styles.row[isDark ? 'dark' : 'light'].expanded
    : isSelected 
      ? styles.row[isDark ? 'dark' : 'light'].selected
      : styles.row[isDark ? 'dark' : 'light'].default;

  const hasActions = actionsList.length > 0;

  return (
    <div
      ref={rowRef}
      role="row"
      tabIndex={0}
      aria-expanded={isExpanded}
      className={cn(
        'relative border-b transition-all duration-200 outline-none',
        'focus:ring-2 focus:ring-blue-500/30 focus:ring-inset',
        hasActions && 'cursor-pointer',
        rowStyle
      )}
      onClick={handleRowClick}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
    >
      {/* Main Row Content */}
      <div className="flex items-center">
        {/* Expand indicator */}
        {hasActions && (
          <div className={cn(
            'flex-shrink-0 w-8 flex items-center justify-center transition-transform duration-200',
            isExpanded && 'transform rotate-180'
          )}>
            <ChevronDown 
              size={16} 
              className={cn(
                'transition-colors',
                isDark ? 'text-gray-500' : 'text-gray-400'
              )} 
            />
          </div>
        )}

        {/* Columns */}
        {columns.map((column, colIndex) => {
          const value = (row as Record<string, unknown>)[column.name];
          const rendered = column.render ? column.render(value, row) : String(value ?? '');
          
          return (
            <div
              key={column.name}
              className={cn(
                'flex-1 px-3 py-3 text-sm truncate',
                column.align === 'center' && 'text-center',
                column.align === 'right' && 'text-right',
                isDark ? 'text-gray-300' : 'text-gray-700'
              )}
              style={{ 
                width: column.width,
                minWidth: typeof column.width === 'number' ? column.width : undefined,
                maxWidth: typeof column.width === 'number' ? column.width : undefined,
              }}
            >
              {rendered}
            </div>
          );
        })}
      </div>

      {/* Expanded Action Bar */}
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
                'flex items-center justify-between px-4 py-3',
                styles.actionBar[isDark ? 'dark' : 'light']
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                {actionsList.map((action) => (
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

              {/* Close Button */}
              <button
                onClick={handleCollapseClick}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  isDark 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
                )}
                title="Свернуть"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const ExpandableRow = memo(ExpandableRowInner) as typeof ExpandableRowInner;

// ============================================================================
// Hook for managing expanded state
// ============================================================================

export function useExpandableRows() {
  const [expandedRowId, setExpandedRowId] = useState<string | number | null>(null);

  const expand = useCallback((rowId: string | number) => {
    setExpandedRowId(rowId);
  }, []);

  const collapse = useCallback(() => {
    setExpandedRowId(null);
  }, []);

  const toggle = useCallback((rowId: string | number) => {
    setExpandedRowId(prev => prev === rowId ? null : rowId);
  }, []);

  return {
    expandedRowId,
    setExpandedRowId,
    expand,
    collapse,
    toggle,
  };
}
