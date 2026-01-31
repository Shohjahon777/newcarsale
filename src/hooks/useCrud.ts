"use client";

import { useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiPost, apiSave, apiDelete, apiEdit, ApiError } from '@/lib/api/client';
import type { FormInterface } from '@/types';

// ============================================================================
// Types
// ============================================================================

interface UseCrudOptions<T> {
  /** Base path for API operations (e.g., 'ap/dealer') */
  basePath: string;
  
  /** Query key for cache invalidation */
  queryKey?: string[];
  
  /** ID field name (default: 'id') */
  idField?: string;
  
  /** Called on successful add */
  onAddSuccess?: (result: T) => void;
  
  /** Called on successful edit */
  onEditSuccess?: (result: T) => void;
  
  /** Called on successful delete */
  onDeleteSuccess?: () => void;
  
  /** Called on any error */
  onError?: (error: Error) => void;
  
  /** Show success notification */
  showSuccessNotification?: boolean;
  
  /** Show error notification */
  showErrorNotification?: boolean;
}

interface CrudState<T> {
  /** Current item being edited (null for new) */
  editingItem: T | null;
  
  /** Whether modal/form is open */
  isOpen: boolean;
  
  /** Whether in loading state */
  isLoading: boolean;
  
  /** Whether in submitting state */
  isSubmitting: boolean;
  
  /** Error message */
  error: string | null;
}

interface UseCrudResult<T> {
  // State
  state: CrudState<T>;
  
  // Form Interface (fi pattern from Biruni)
  fi: FormInterface<T>;
  
  // Actions
  openAdd: () => void;
  openEdit: (item: T) => void;
  openView: (item: T) => void;
  close: () => void;
  
  // CRUD Operations
  add: (data: Partial<T>) => Promise<T>;
  edit: (data: T) => Promise<T>;
  delete: (ids: Record<string, unknown>) => Promise<void>;
  deleteMany: (ids: (string | number)[]) => Promise<void>;
  
  // Load operations
  loadForEdit: (id: string | number) => Promise<T>;
  
  // Reset
  reset: () => void;
  
  // Loading states
  isAdding: boolean;
  isEditing: boolean;
  isDeleting: boolean;
}

// ============================================================================
// Hook
// ============================================================================

/**
 * Hook for CRUD operations on entities
 * 
 * Provides the Biruni `fi` (form interface) pattern for standardized CRUD.
 * 
 * @example
 * ```tsx
 * const crud = useCrud<Dealer>({
 *   basePath: 'ap/dealer',
 *   queryKey: ['ap/dealer$list'],
 *   idField: 'dealer_id',
 *   onAddSuccess: (dealer) => toast.success(`Dealer ${dealer.name} created`),
 * });
 * 
 * // Open add form
 * crud.openAdd();
 * 
 * // Open edit form
 * crud.openEdit(dealer);
 * 
 * // Submit
 * await crud.fi.add?.onClick?.(formData);
 * 
 * // Delete
 * await crud.fi.delete?.onClick?.({ dealer_id: dealer.dealer_id });
 * ```
 */
export function useCrud<T extends Record<string, unknown>>(
  options: UseCrudOptions<T>
): UseCrudResult<T> {
  const queryClient = useQueryClient();
  const idField = options.idField || 'id';

  // State
  const [state, setState] = useState<CrudState<T>>({
    editingItem: null,
    isOpen: false,
    isLoading: false,
    isSubmitting: false,
    error: null,
  });

  // Invalidate queries on success
  const invalidateQueries = useCallback(() => {
    if (options.queryKey) {
      queryClient.invalidateQueries({ queryKey: options.queryKey });
    } else {
      queryClient.invalidateQueries({ queryKey: [options.basePath] });
    }
  }, [queryClient, options.queryKey, options.basePath]);

  // Handle error
  const handleError = useCallback((error: unknown) => {
    const message = error instanceof ApiError 
      ? error.message 
      : error instanceof Error 
        ? error.message 
        : 'An error occurred';
    
    setState((prev) => ({ ...prev, error: message, isSubmitting: false }));
    
    if (options.onError && error instanceof Error) {
      options.onError(error);
    }
    
    throw error;
  }, [options]);

  // Add mutation
  const addMutation = useMutation({
    mutationFn: async (data: Partial<T>) => {
      setState((prev) => ({ ...prev, isSubmitting: true, error: null }));
      const result = await apiSave<Partial<T>, T>(options.basePath, data);
      return result;
    },
    onSuccess: (result) => {
      setState((prev) => ({ ...prev, isSubmitting: false, isOpen: false }));
      invalidateQueries();
      options.onAddSuccess?.(result);
    },
    onError: handleError,
  });

  // Edit mutation
  const editMutation = useMutation({
    mutationFn: async (data: T) => {
      setState((prev) => ({ ...prev, isSubmitting: true, error: null }));
      const result = await apiSave<T, T>(options.basePath, data);
      return result;
    },
    onSuccess: (result) => {
      setState((prev) => ({ ...prev, isSubmitting: false, isOpen: false }));
      invalidateQueries();
      options.onEditSuccess?.(result);
    },
    onError: handleError,
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (ids: Record<string, unknown>) => {
      setState((prev) => ({ ...prev, isSubmitting: true, error: null }));
      await apiPost(`${options.basePath}$delete`, ids);
    },
    onSuccess: () => {
      setState((prev) => ({ ...prev, isSubmitting: false }));
      invalidateQueries();
      options.onDeleteSuccess?.();
    },
    onError: handleError,
  });

  // Load for edit
  const loadForEdit = useCallback(async (id: string | number): Promise<T> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const result = await apiEdit<T>(options.basePath, id);
      setState((prev) => ({ ...prev, isLoading: false, editingItem: result }));
      return result;
    } catch (error) {
      setState((prev) => ({ 
        ...prev, 
        isLoading: false, 
        error: error instanceof Error ? error.message : 'Load failed' 
      }));
      throw error;
    }
  }, [options.basePath]);

  // Open handlers
  const openAdd = useCallback(() => {
    setState({
      editingItem: null,
      isOpen: true,
      isLoading: false,
      isSubmitting: false,
      error: null,
    });
  }, []);

  const openEdit = useCallback((item: T) => {
    setState({
      editingItem: item,
      isOpen: true,
      isLoading: false,
      isSubmitting: false,
      error: null,
    });
  }, []);

  const openView = useCallback((item: T) => {
    setState({
      editingItem: item,
      isOpen: true,
      isLoading: false,
      isSubmitting: false,
      error: null,
    });
  }, []);

  const close = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false, editingItem: null, error: null }));
  }, []);

  const reset = useCallback(() => {
    setState({
      editingItem: null,
      isOpen: false,
      isLoading: false,
      isSubmitting: false,
      error: null,
    });
  }, []);

  // CRUD operations
  const add = useCallback(async (data: Partial<T>): Promise<T> => {
    return addMutation.mutateAsync(data);
  }, [addMutation]);

  const edit = useCallback(async (data: T): Promise<T> => {
    return editMutation.mutateAsync(data);
  }, [editMutation]);

  const deleteOne = useCallback(async (ids: Record<string, unknown>): Promise<void> => {
    return deleteMutation.mutateAsync(ids);
  }, [deleteMutation]);

  const deleteMany = useCallback(async (ids: (string | number)[]): Promise<void> => {
    return deleteMutation.mutateAsync({ [idField]: ids });
  }, [deleteMutation, idField]);

  // Build Form Interface (fi pattern)
  const fi: FormInterface<T> = {
    add: {
      title: 'Добавить',
      onClick: async (data) => {
        const result = await add(data || {});
        return result;
      },
    },
    edit: {
      title: 'Редактировать',
      onClick: async (data) => {
        const result = await edit(data);
        return result;
      },
    },
    delete: {
      title: 'Удалить',
      onClick: async (ids) => {
        await deleteOne(ids);
      },
    },
    view: {
      title: 'Просмотр',
      onClick: (row) => {
        openView(row);
      },
    },
  };

  return {
    // State
    state,
    
    // Form Interface
    fi,
    
    // Actions
    openAdd,
    openEdit,
    openView,
    close,
    
    // CRUD Operations
    add,
    edit,
    delete: deleteOne,
    deleteMany,
    
    // Load
    loadForEdit,
    
    // Reset
    reset,
    
    // Loading states
    isAdding: addMutation.isPending,
    isEditing: editMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

// ============================================================================
// Confirmation Dialog Hook
// ============================================================================

interface UseConfirmOptions {
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'danger';
}

interface UseConfirmResult {
  isOpen: boolean;
  confirm: (options?: UseConfirmOptions) => Promise<boolean>;
  cancel: () => void;
  currentOptions: UseConfirmOptions | null;
}

/**
 * Hook for confirmation dialogs
 * 
 * @example
 * ```tsx
 * const confirm = useConfirm();
 * 
 * const handleDelete = async () => {
 *   const confirmed = await confirm.confirm({
 *     title: 'Delete Record',
 *     message: 'Are you sure you want to delete this record?',
 *     variant: 'danger',
 *   });
 *   
 *   if (confirmed) {
 *     await deleteRecord();
 *   }
 * };
 * ```
 */
export function useConfirm(): UseConfirmResult {
  const [isOpen, setIsOpen] = useState(false);
  const [currentOptions, setCurrentOptions] = useState<UseConfirmOptions | null>(null);
  const [resolver, setResolver] = useState<((value: boolean) => void) | null>(null);

  const confirm = useCallback((options?: UseConfirmOptions): Promise<boolean> => {
    setCurrentOptions(options || null);
    setIsOpen(true);
    
    return new Promise((resolve) => {
      setResolver(() => resolve);
    });
  }, []);

  const handleConfirm = useCallback(() => {
    setIsOpen(false);
    resolver?.(true);
    setResolver(null);
    setCurrentOptions(null);
  }, [resolver]);

  const handleCancel = useCallback(() => {
    setIsOpen(false);
    resolver?.(false);
    setResolver(null);
    setCurrentOptions(null);
  }, [resolver]);

  return {
    isOpen,
    confirm,
    cancel: handleCancel,
    currentOptions,
  };
}
