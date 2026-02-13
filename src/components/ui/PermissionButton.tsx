"use client";

/**
 * PermissionButton Component
 * 
 * A button that automatically shows/hides based on form permissions (fi object).
 * Equivalent to the legacy Biruni pattern: ng-if="fi.xxx"
 * 
 * Usage:
 * ```tsx
 * // Basic usage - auto-hides if fi.add is undefined
 * <PermissionButton fi={fi} action="add" onClick={handleAdd}>
 *   Add New
 * </PermissionButton>
 * 
 * // With automatic title from fi
 * <PermissionButton fi={fi} action="edit" onClick={handleEdit} useTitle />
 * 
 * // Row action - passes row data to onClick
 * <PermissionButton fi={fi} action="delete" onClick={handleDelete} row={row} />
 * 
 * // With confirmation dialog
 * <PermissionButton fi={fi} action="delete" onClick={handleDelete} confirm="Delete this record?" />
 * ```
 */

import { ReactNode, useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';
import type { FormInterface } from '@/hooks/useFormInterface';
import { cn } from '@/lib/utils';

// ============================================================================
// Types
// ============================================================================

export interface PermissionButtonProps {
  /** Form interface object containing permissions */
  fi: FormInterface;
  /** Action key to check permission for */
  action: string;
  /** Click handler */
  onClick?: (row?: unknown) => void | Promise<void>;
  /** Row data for row actions */
  row?: unknown;
  /** Button children - if not provided and useTitle is true, uses fi[action].title */
  children?: ReactNode;
  /** Use the title from fi[action].title as button text */
  useTitle?: boolean;
  /** Confirmation message - shows confirm dialog before executing */
  confirm?: string;
  /** Button variant */
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  /** Button size */
  size?: 'default' | 'sm' | 'lg' | 'icon';
  /** Additional class names */
  className?: string;
  /** Disabled state (in addition to permission check) */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Icon to show before text */
  icon?: ReactNode;
  /** Render nothing instead of disabled button when no permission */
  hideWhenNoPermission?: boolean;
  /** Title attribute for tooltip */
  title?: string;
}

// ============================================================================
// Component
// ============================================================================

export function PermissionButton({
  fi,
  action,
  onClick,
  row,
  children,
  useTitle = false,
  confirm,
  variant = 'default',
  size = 'sm',
  className,
  disabled = false,
  loading = false,
  icon,
  hideWhenNoPermission = true,
  title,
}: PermissionButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  // Get the action handler from fi
  const actionHandler = fi[action];
  const hasPermission = !!actionHandler;
  
  // Handle click with optional confirmation
  const handleClick = useCallback(async () => {
    if (!onClick) return;
    
    // Show confirmation if needed
    if (confirm) {
      const confirmed = window.confirm(confirm);
      if (!confirmed) return;
    }
    
    setIsLoading(true);
    try {
      await onClick(row);
    } finally {
      setIsLoading(false);
    }
  }, [onClick, row, confirm]);
  
  // If no permission and hideWhenNoPermission is true, render nothing
  if (!hasPermission && hideWhenNoPermission) {
    return null;
  }
  
  // Determine button text
  const buttonText = children || (useTitle && actionHandler?.title) || action;
  
  // Determine variant based on action if not specified
  const effectiveVariant = variant === 'default' 
    ? getDefaultVariant(action)
    : variant;
  
  return (
    <Button
      variant={effectiveVariant}
      size={size}
      className={cn(className)}
      onClick={handleClick}
      disabled={!hasPermission || disabled || loading || isLoading}
      title={title || (typeof actionHandler?.title === 'string' ? actionHandler.title : undefined)}
    >
      {(loading || isLoading) ? (
        <span className="flex items-center gap-2">
          <LoadingSpinner />
          {buttonText}
        </span>
      ) : (
        <span className="flex items-center gap-2">
          {icon}
          {buttonText}
        </span>
      )}
    </Button>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

/**
 * Get default button variant based on action type
 */
function getDefaultVariant(action: string): PermissionButtonProps['variant'] {
  switch (action) {
    case 'add':
      return 'default';
    case 'delete':
      return 'destructive';
    case 'edit':
    case 'view':
      return 'outline';
    default:
      return 'secondary';
  }
}

// ============================================================================
// Specialized Button Components
// ============================================================================

/**
 * Add button with permission check
 */
export function AddButton({
  fi,
  onClick,
  children = 'Add',
  ...props
}: Omit<PermissionButtonProps, 'action'>) {
  return (
    <PermissionButton fi={fi} action="add" onClick={onClick} {...props}>
      {children}
    </PermissionButton>
  );
}

/**
 * Edit button with permission check
 */
export function EditButton({
  fi,
  onClick,
  row,
  children = 'Edit',
  ...props
}: Omit<PermissionButtonProps, 'action'>) {
  return (
    <PermissionButton fi={fi} action="edit" onClick={onClick} row={row} {...props}>
      {children}
    </PermissionButton>
  );
}

/**
 * Delete button with permission check and confirmation
 */
export function DeleteButton({
  fi,
  onClick,
  row,
  children = 'Delete',
  confirm = 'Are you sure you want to delete this record?',
  ...props
}: Omit<PermissionButtonProps, 'action' | 'confirm'> & { confirm?: string }) {
  return (
    <PermissionButton
      fi={fi}
      action="delete"
      onClick={onClick}
      row={row}
      confirm={confirm}
      variant="destructive"
      {...props}
    >
      {children}
    </PermissionButton>
  );
}

/**
 * View button with permission check
 */
export function ViewButton({
  fi,
  onClick,
  row,
  children = 'View',
  ...props
}: Omit<PermissionButtonProps, 'action'>) {
  return (
    <PermissionButton fi={fi} action="view" onClick={onClick} row={row} {...props}>
      {children}
    </PermissionButton>
  );
}

// ============================================================================
// Row Actions Component
// ============================================================================

export interface RowActionsProps {
  /** Form interface object */
  fi: FormInterface;
  /** Row data */
  row: unknown;
  /** Edit handler */
  onEdit?: (row: unknown) => void;
  /** Delete handler */
  onDelete?: (row: unknown) => void;
  /** View handler */
  onView?: (row: unknown) => void;
  /** Additional custom actions */
  customActions?: Array<{
    key: string;
    label?: string;
    onClick: (row: unknown) => void;
    confirm?: string;
    variant?: PermissionButtonProps['variant'];
  }>;
  /** Class name for the container */
  className?: string;
}

/**
 * Row actions component for grid rows
 * Renders visible action buttons (not hidden in dropdown)
 */
export function RowActions({
  fi,
  row,
  onEdit,
  onDelete,
  onView,
  customActions = [],
  className,
}: RowActionsProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {onView && (
        <ViewButton fi={fi} onClick={() => onView(row)} row={row} size="sm" />
      )}
      {onEdit && (
        <EditButton fi={fi} onClick={() => onEdit(row)} row={row} size="sm" />
      )}
      {onDelete && (
        <DeleteButton fi={fi} onClick={() => onDelete(row)} row={row} size="sm" />
      )}
      {customActions.map((action) => (
        <PermissionButton
          key={action.key}
          fi={fi}
          action={action.key}
          onClick={() => action.onClick(row)}
          row={row}
          confirm={action.confirm}
          variant={action.variant}
          size="sm"
        >
          {action.label || fi[action.key]?.title || action.key}
        </PermissionButton>
      ))}
    </div>
  );
}

export default PermissionButton;
