"use client";

import { useEffect, useState, useMemo } from 'react';
import { apiModel, type ModalResponse, type ModalAction } from '@/lib/api/client';
import { toast } from '@/components/ui/toast';

// ============================================================================
// Types
// ============================================================================

export interface FormPermissions {
  /** Page title from server */
  title: string;
  /** Whether user can add records */
  canAdd: boolean;
  /** Whether user can edit records */
  canEdit: boolean;
  /** Whether user can delete records */
  canDelete: boolean;
  /** Whether user is filial head */
  isHead: boolean;
  /** Whether form is favorite */
  isFavorite: boolean;
  /** All permitted actions (including custom ones) */
  actions: ModalAction[];
  /** Custom actions (everything except add/edit/delete) */
  customActions: ModalAction[];
  /** Check if a specific action key is permitted */
  hasAction: (key: string) => boolean;
  /** Page model data returned by &model */
  model: unknown;
  /** Loading state */
  isLoading: boolean;
  /** Error state */
  error: string | null;
  /** Full response */
  raw: ModalResponse | null;
}

// Standard CRUD action keys
const CRUD_KEYS = new Set(['add', 'edit', 'delete']);

// ============================================================================
// Hook
// ============================================================================

/**
 * Hook to fetch form permissions via Biruni's &model endpoint.
 *
 * Automatically sends a request to `{formPath}&model` when the formPath changes,
 * returning the permitted actions (fi buttons) for the current user.
 *
 * @example
 * ```tsx
 * const permissions = useFormPermissions('ap/color_list');
 *
 * // Use in UI
 * {permissions.canAdd && <AddButton onClick={handleAdd} />}
 * {permissions.canEdit && <EditButton onClick={handleEdit} />}
 * {permissions.canDelete && <DeleteButton onClick={handleDelete} />}
 *
 * // Custom actions
 * {permissions.customActions.map(action => (
 *   <Button key={action.key}>{action.title}</Button>
 * ))}
 * ```
 */
export function useFormPermissions(formPath: string): FormPermissions {
  const [modelData, setModelData] = useState<ModalResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!formPath) return;

    let cancelled = false;

    async function fetchModel() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await apiModel(formPath);
        if (!cancelled) {
          setModelData(response);
        }
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Не удалось загрузить права формы';
          console.error(`[useFormPermissions] Error fetching &model for ${formPath}:`, err);
          setError(message);
          toast.error(`Ошибка загрузки прав: ${message}`);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchModel();

    return () => {
      cancelled = true;
    };
  }, [formPath]);

  // Build action lookup set for quick checks
  const actionKeys = useMemo(() => {
    if (!modelData?.actions) return new Set<string>();
    return new Set(modelData.actions.map(a => a.key));
  }, [modelData?.actions]);

  // Separate custom actions from CRUD actions
  const customActions = useMemo(() => {
    if (!modelData?.actions) return [];
    return modelData.actions.filter(a => !CRUD_KEYS.has(a.key));
  }, [modelData?.actions]);

  return useMemo(() => ({
    title: modelData?.title || '',
    canAdd: actionKeys.has('add'),
    canEdit: actionKeys.has('edit'),
    canDelete: actionKeys.has('delete'),
    isHead: modelData?.isHead || false,
    isFavorite: modelData?.isFavorite || false,
    actions: modelData?.actions || [],
    customActions,
    hasAction: (key: string) => actionKeys.has(key),
    model: modelData?.model || null,
    isLoading,
    error,
    raw: modelData,
  }), [modelData, actionKeys, customActions, isLoading, error]);
}
