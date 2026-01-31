"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiSave, apiDelete, ApiError } from "@/lib/api/client";

interface UseSaveOptions<T, R> {
  /** Query keys to invalidate on success */
  invalidateKeys?: string[];
  /** Callback on success */
  onSuccess?: (data: R, variables: T) => void;
  /** Callback on error */
  onError?: (error: Error) => void;
}

interface UseDeleteOptions {
  /** Query keys to invalidate on success */
  invalidateKeys?: string[];
  /** Callback on success */
  onSuccess?: () => void;
  /** Callback on error */
  onError?: (error: Error) => void;
}

/**
 * Hook for saving (create/update) records
 * 
 * @example
 * ```tsx
 * const saveMutation = useSave<OrderFormData>('ap/order', {
 *   invalidateKeys: ['ap/order$list'],
 *   onSuccess: () => {
 *     toast.success('Order saved');
 *     router.back();
 *   },
 * });
 * 
 * // In form submit:
 * await saveMutation.mutateAsync(formData);
 * ```
 */
export function useSave<T, R = { id: number }>(
  path: string,
  options: UseSaveOptions<T, R> = {}
) {
  const queryClient = useQueryClient();

  return useMutation<R, Error, T>({
    mutationFn: (data) => apiSave<T, R>(path, data),
    onSuccess: (data, variables) => {
      // Invalidate related queries
      if (options.invalidateKeys) {
        options.invalidateKeys.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: [key] });
        });
      }
      options.onSuccess?.(data, variables);
    },
    onError: (error) => {
      options.onError?.(error);
    },
  });
}

/**
 * Hook for deleting records
 * 
 * @example
 * ```tsx
 * const deleteMutation = useDelete('ap/order', {
 *   invalidateKeys: ['ap/order$list'],
 *   onSuccess: () => toast.success('Order deleted'),
 * });
 * 
 * // Delete single:
 * await deleteMutation.mutateAsync(123);
 * 
 * // Delete multiple:
 * await deleteMutation.mutateAsync([123, 456, 789]);
 * ```
 */
export function useDelete(
  path: string,
  options: UseDeleteOptions = {}
) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number | number[]>({
    mutationFn: (ids) => apiDelete(path, ids),
    onSuccess: () => {
      // Invalidate related queries
      if (options.invalidateKeys) {
        options.invalidateKeys.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: [key] });
        });
      }
      options.onSuccess?.();
    },
    onError: (error) => {
      options.onError?.(error);
    },
  });
}

/**
 * Type guard to check if error is an ApiError
 */
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/**
 * Get field-specific error message from ApiError
 */
export function getFieldError(error: unknown, field: string): string | undefined {
  if (isApiError(error)) {
    if (error.field === field) {
      return error.message;
    }
    return error.errors?.find((e) => e.field === field)?.message;
  }
  return undefined;
}
