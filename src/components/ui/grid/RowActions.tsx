"use client";

import React, { memo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, Edit2, Trash2, Eye, ChevronDown } from 'lucide-react';
import { useGridContext } from './GridContext';
import { cn } from '@/lib/utils';
import type { ActionDef } from '@/types';

// ============================================================================
// Styles
// ============================================================================

const actionStyles = {
  button: {
    dark: 'text-gray-400 hover:text-white hover:bg-gray-700',
    light: 'text-gray-500 hover:text-gray-900 hover:bg-gray-100',
  },
  dropdown: {
    dark: 'bg-gray-900 border-gray-700',
    light: 'bg-white border-gray-200',
  },
  item: {
    dark: 'hover:bg-gray-800 text-gray-300',
    light: 'hover:bg-gray-50 text-gray-700',
  },
  danger: {
    dark: 'hover:bg-red-500/10 text-red-400',
    light: 'hover:bg-red-50 text-red-600',
  },
};

// ============================================================================
// Action Button
// ============================================================================

interface ActionButtonProps {
  action: ActionDef<unknown>;
  row: unknown;
  isDark: boolean;
  onClose: () => void;
}

const ActionButton = memo(function ActionButton({
  action,
  row,
  isDark,
  onClose,
}: ActionButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  // Check if action should be shown
  if (action.show && !action.show(row)) {
    return null;
  }

  // Check if action is enabled
  const isEnabled = action.enabled ? action.enabled(row) : true;

  // Handle click with optional confirmation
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

  // Handle cancel confirmation
  const handleCancel = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsConfirming(false);
  }, []);

  const Icon = action.icon;
  const isDanger = action.variant === 'danger';

  if (isConfirming) {
    return (
      <div className="flex items-center gap-1 px-2 py-1">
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
          ? actionStyles.danger[isDark ? 'dark' : 'light']
          : actionStyles.item[isDark ? 'dark' : 'light'],
        !isEnabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {Icon && <Icon size={14} />}
      <span>{action.label}</span>
    </button>
  );
});

// ============================================================================
// Inline Actions
// ============================================================================

interface InlineActionsProps {
  row: unknown;
  isDark: boolean;
}

const InlineActions = memo(function InlineActions({
  row,
  isDark,
}: InlineActionsProps) {
  const ctx = useGridContext();
  const { schema } = ctx;
  
  const actions = schema.actions;
  if (!actions) return null;

  const handleEdit = useCallback(() => {
    actions.edit?.onClick?.(row);
  }, [actions.edit, row]);

  const handleView = useCallback(() => {
    actions.view?.onClick?.(row);
  }, [actions.view, row]);

  return (
    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* View Button */}
      {actions.view && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleView();
          }}
          className={cn(
            'p-1.5 rounded transition-colors',
            actionStyles.button[isDark ? 'dark' : 'light']
          )}
          title="Просмотр"
        >
          <Eye size={14} />
        </button>
      )}

      {/* Edit Button */}
      {actions.edit && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleEdit();
          }}
          className={cn(
            'p-1.5 rounded transition-colors',
            actionStyles.button[isDark ? 'dark' : 'light']
          )}
          title="Редактировать"
        >
          <Edit2 size={14} />
        </button>
      )}
    </div>
  );
});

// ============================================================================
// Main RowActions Component
// ============================================================================

interface RowActionsProps {
  row: unknown;
}

export const RowActions = memo(function RowActions({
  row,
}: RowActionsProps) {
  const ctx = useGridContext();
  const { isDark, schema } = ctx;
  const [isOpen, setIsOpen] = useState(false);

  const actions = schema.actions;
  if (!actions) return null;

  const rowActions = actions.row || [];
  const hasEdit = !!actions.edit;
  const hasDelete = !!actions.delete;
  const hasView = !!actions.view;
  const hasDropdownActions = rowActions.length > 0 || hasDelete;

  // Build actions list for dropdown
  const dropdownActions: ActionDef<unknown>[] = [];

  if (hasView) {
    dropdownActions.push({
      id: 'view',
      label: actions.view?.label || 'Просмотр',
      icon: Eye,
      onClick: () => actions.view?.onClick?.(row),
    });
  }

  if (hasEdit) {
    dropdownActions.push({
      id: 'edit',
      label: actions.edit?.label || 'Редактировать',
      icon: Edit2,
      onClick: () => actions.edit?.onClick?.(row),
    });
  }

  // Add custom row actions
  dropdownActions.push(...rowActions);

  if (hasDelete) {
    dropdownActions.push({
      id: 'delete',
      label: actions.delete?.label || 'Удалить',
      icon: Trash2,
      variant: 'danger',
      confirm: actions.delete?.confirm !== false,
      onClick: () => actions.delete?.onClick?.(row),
    });
  }

  // Close dropdown
  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Close on outside click
  React.useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = () => {
      setIsOpen(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative flex items-center">
      {/* Inline Actions (Edit only) */}
      <InlineActions row={row} isDark={isDark} />

      {/* More Button with Dropdown */}
      {hasDropdownActions && (
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
            className={cn(
              'p-1.5 rounded transition-colors',
              isOpen
                ? isDark
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-100 text-gray-900'
                : actionStyles.button[isDark ? 'dark' : 'light']
            )}
          >
            <MoreVertical size={14} />
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -5, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={cn(
                  'absolute right-0 top-full mt-1 z-50 min-w-[140px] rounded-lg border shadow-xl overflow-hidden',
                  actionStyles.dropdown[isDark ? 'dark' : 'light']
                )}
                onClick={(e) => e.stopPropagation()}
              >
                {dropdownActions.map((action, index) => (
                  <React.Fragment key={action.id}>
                    {/* Separator before delete action */}
                    {action.variant === 'danger' && index > 0 && (
                      <div
                        className={cn(
                          'my-1 border-t',
                          isDark ? 'border-gray-800' : 'border-gray-100'
                        )}
                      />
                    )}
                    <ActionButton
                      action={action}
                      row={row}
                      isDark={isDark}
                      onClose={handleClose}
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
