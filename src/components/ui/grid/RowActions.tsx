"use client";

/**
 * RowActions Component
 * 
 * Professional row actions matching the old Biruni <b-action> pattern.
 * Shows visible buttons directly in each row (NOT hidden in dropdown).
 * 
 * Old System (Biruni):
 * ```html
 * <b-action>
 *   <button ng-click="edit(row)" ng-if="fi.edit">{{ fi.edit.title }}</button>
 *   <button ng-click="deleteOne(row)" ng-if="fi.delete">{{ fi.delete.title }}</button>
 * </b-action>
 * ```
 * 
 * New System:
 * - Primary actions (View, Edit, Delete) shown as visible buttons
 * - Additional custom actions can overflow to a dropdown
 * - Permission-aware (respects fi object)
 */

import React, { memo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreHorizontal, Edit2, Trash2, Eye } from 'lucide-react';
import { useGridContext } from './GridContext';
import { cn } from '@/lib/utils';
import type { ActionDef } from '@/types';

// ============================================================================
// Styles
// ============================================================================

const actionStyles = {
  // Visible action buttons (primary actions)
  visibleButton: {
    dark: {
      default: 'text-gray-300 bg-gray-800/50 hover:bg-gray-700 hover:text-white border-gray-700',
      primary: 'text-blue-300 bg-blue-900/20 hover:bg-blue-800/30 hover:text-blue-200 border-blue-700/30',
      danger: 'text-red-400 bg-red-900/20 hover:bg-red-800/30 hover:text-red-300 border-red-700/30',
      success: 'text-green-400 bg-green-900/20 hover:bg-green-800/30 hover:text-green-300 border-green-700/30',
    },
    light: {
      default: 'text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 border-gray-200',
      primary: 'text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 border-blue-200',
      danger: 'text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 border-red-200',
      success: 'text-green-600 bg-green-50 hover:bg-green-100 hover:text-green-700 border-green-200',
    },
  },
  // Overflow dropdown
  dropdown: {
    dark: 'bg-gray-900 border-gray-700',
    light: 'bg-white border-gray-200',
  },
  dropdownItem: {
    dark: 'hover:bg-gray-800 text-gray-300',
    light: 'hover:bg-gray-50 text-gray-700',
  },
  dropdownDanger: {
    dark: 'hover:bg-red-500/10 text-red-400',
    light: 'hover:bg-red-50 text-red-600',
  },
};

// ============================================================================
// Types
// ============================================================================

interface VisibleActionButtonProps {
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'danger' | 'success';
  disabled?: boolean;
  confirm?: string | boolean;
  isDark: boolean;
  title?: string;
}

// ============================================================================
// Visible Action Button (Always Shown)
// ============================================================================

const VisibleActionButton = memo(function VisibleActionButton({
  label,
  icon: Icon,
  onClick,
  variant = 'default',
  disabled = false,
  confirm,
  isDark,
  title,
}: VisibleActionButtonProps) {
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

  // Confirmation state
  if (isConfirming) {
    return (
      <div className="flex items-center gap-1">
        <span className={cn(
          'text-[10px] px-1',
          isDark ? 'text-gray-400' : 'text-gray-500'
        )}>
          Уверены?
        </span>
        <button
          onClick={handleClick}
          className="px-2 py-0.5 text-[10px] font-medium text-white bg-red-500 hover:bg-red-600 rounded transition-colors"
        >
          Да
        </button>
        <button
          onClick={handleCancel}
          className={cn(
            'px-2 py-0.5 text-[10px] font-medium rounded transition-colors',
            isDark ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'
          )}
        >
          Нет
        </button>
      </div>
    );
  }

  const colorStyle = actionStyles.visibleButton[isDark ? 'dark' : 'light'][variant];

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      title={title || label}
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border transition-all',
        colorStyle,
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {Icon && <Icon size={12} />}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
});

// ============================================================================
// Overflow Dropdown Item
// ============================================================================

interface DropdownActionButtonProps {
  action: ActionDef<unknown>;
  row: unknown;
  isDark: boolean;
  onClose: () => void;
}

const DropdownActionButton = memo(function DropdownActionButton({
  action,
  row,
  isDark,
  onClose,
}: DropdownActionButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  // Check visibility
  if (action.show && !action.show(row)) {
    return null;
  }

  // Check enabled
  const isEnabled = action.enabled ? action.enabled(row) : true;

  const handleClick = useCallback(async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (action.confirm && !isConfirming) {
      setIsConfirming(true);
      return;
    }
    
    setIsConfirming(false);
    onClose();
    await action.onClick(row);
  }, [action, row, isConfirming, onClose]);

  const handleCancel = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsConfirming(false);
  }, []);

  const Icon = action.icon;
  const isDanger = action.variant === 'danger';

  if (isConfirming) {
    return (
      <div className="flex items-center gap-1 px-3 py-2">
        <span className="text-[10px] text-gray-500 mr-1">Уверены?</span>
        <button
          onClick={handleClick}
          className="px-2 py-0.5 text-[10px] font-medium text-white bg-red-500 hover:bg-red-600 rounded transition-colors"
        >
          Да
        </button>
        <button
          onClick={handleCancel}
          className={cn(
            'px-2 py-0.5 text-[10px] font-medium rounded transition-colors',
            isDark ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'
          )}
        >
          Нет
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={!isEnabled}
      className={cn(
        'w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors',
        isDanger
          ? actionStyles.dropdownDanger[isDark ? 'dark' : 'light']
          : actionStyles.dropdownItem[isDark ? 'dark' : 'light'],
        !isEnabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {Icon && <Icon size={14} />}
      <span>{action.label}</span>
    </button>
  );
});

// ============================================================================
// Main RowActions Component
// ============================================================================

interface RowActionsProps {
  row: unknown;
  /** Maximum number of visible buttons before overflow to dropdown */
  maxVisible?: number;
}

export const RowActions = memo(function RowActions({
  row,
  maxVisible = 3,
}: RowActionsProps) {
  const ctx = useGridContext();
  const { isDark, schema } = ctx;
  const [isOverflowOpen, setIsOverflowOpen] = useState(false);

  const actions = schema.actions;
  if (!actions) return null;

  const rowActions = actions.row || [];
  const hasEdit = !!actions.edit;
  const hasDelete = !!actions.delete;
  const hasView = !!actions.view;

  // Build all actions list
  const allActions: Array<{
    id: string;
    label: string;
    icon?: React.ComponentType<{ size?: number; className?: string }>;
    onClick: () => void;
    variant?: 'default' | 'primary' | 'danger' | 'success';
    confirm?: string | boolean;
    show?: (row: unknown) => boolean;
    enabled?: (row: unknown) => boolean;
  }> = [];

  // Standard CRUD actions (visible by default)
  if (hasView) {
    allActions.push({
      id: 'view',
      label: actions.view?.label || 'View',
      icon: Eye,
      onClick: () => actions.view?.onClick?.(row),
      variant: 'default',
    });
  }

  if (hasEdit) {
    allActions.push({
      id: 'edit',
      label: actions.edit?.label || 'Edit',
      icon: Edit2,
      onClick: () => actions.edit?.onClick?.(row),
      variant: 'primary',
    });
  }

  // Custom row actions
  rowActions.forEach((action) => {
    allActions.push({
      id: action.id,
      label: action.label,
      icon: action.icon,
      onClick: () => action.onClick(row),
      variant: action.variant as 'default' | 'primary' | 'danger' | 'success' | undefined,
      confirm: action.confirm,
      show: action.show,
      enabled: action.enabled,
    });
  });

  // Delete action (always last)
  if (hasDelete) {
    allActions.push({
      id: 'delete',
      label: actions.delete?.label || 'Delete',
      icon: Trash2,
      onClick: () => actions.delete?.onClick?.(row),
      variant: 'danger',
      confirm: actions.delete?.confirm !== false ? 'Delete this record?' : false,
    });
  }

  // Filter out hidden actions
  const visibleActions = allActions.filter(
    (action) => !action.show || action.show(row)
  );

  // Split into visible and overflow
  const primaryActions = visibleActions.slice(0, maxVisible);
  const overflowActions = visibleActions.slice(maxVisible);

  // Close overflow dropdown
  const handleCloseOverflow = useCallback(() => {
    setIsOverflowOpen(false);
  }, []);

  // Close on outside click
  React.useEffect(() => {
    if (!isOverflowOpen) return;

    const handleClickOutside = () => {
      setIsOverflowOpen(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOverflowOpen]);

  if (visibleActions.length === 0) return null;

  return (
    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
      {/* Primary Actions - VISIBLE BUTTONS (not dropdown) */}
      {primaryActions.map((action) => (
        <VisibleActionButton
          key={action.id}
          label={action.label}
          icon={action.icon}
          onClick={action.onClick}
          variant={action.variant}
          disabled={action.enabled ? !action.enabled(row) : false}
          confirm={action.confirm}
          isDark={isDark}
        />
      ))}

      {/* Overflow Actions - Dropdown for extras */}
      {overflowActions.length > 0 && (
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOverflowOpen(!isOverflowOpen);
            }}
            className={cn(
              'p-1.5 rounded border transition-colors',
              isOverflowOpen
                ? isDark
                  ? 'bg-gray-700 text-white border-gray-600'
                  : 'bg-gray-200 text-gray-900 border-gray-300'
                : isDark
                  ? 'text-gray-400 hover:text-white hover:bg-gray-700 border-gray-700'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border-gray-200'
            )}
            title="More actions"
          >
            <MoreHorizontal size={14} />
          </button>

          <AnimatePresence>
            {isOverflowOpen && (
              <motion.div
                initial={{ opacity: 0, y: -5, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={cn(
                  'absolute right-0 top-full mt-1 z-50 min-w-[160px] rounded-lg border shadow-xl overflow-hidden',
                  actionStyles.dropdown[isDark ? 'dark' : 'light']
                )}
                onClick={(e) => e.stopPropagation()}
              >
                {overflowActions.map((action, index) => (
                  <React.Fragment key={action.id}>
                    {/* Separator before danger actions */}
                    {action.variant === 'danger' && index > 0 && (
                      <div
                        className={cn(
                          'my-1 border-t',
                          isDark ? 'border-gray-800' : 'border-gray-100'
                        )}
                      />
                    )}
                    <DropdownActionButton
                      action={{
                        id: action.id,
                        label: action.label,
                        icon: action.icon,
                        onClick: action.onClick,
                        variant: action.variant,
                        confirm: action.confirm,
                        show: action.show,
                        enabled: action.enabled,
                      } as ActionDef<unknown>}
                      row={row}
                      isDark={isDark}
                      onClose={handleCloseOverflow}
                    />
                  </React.Fragment>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
});
