/**
 * useFormInterface Hook
 * 
 * Provides form-level permissions (fi object) matching the legacy Biruni system.
 * 
 * In the old system, `fi` is an object containing permission-gated actions:
 * - fi.add, fi.edit, fi.delete, fi.view (standard CRUD)
 * - fi.custom_action (custom actions defined per form)
 * 
 * Each action has:
 * - A function to execute the action
 * - A `title` property for display text
 * 
 * Usage:
 * ```tsx
 * const { fi, loading, error } = useFormInterface('ap/dealer_list');
 * 
 * // Check permission and render button
 * {fi.add && <button onClick={() => add()}>{fi.add.title}</button>}
 * 
 * // Or use PermissionButton component
 * <PermissionButton fi={fi} action="add" onClick={add} />
 * ```
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { apiPost } from '@/lib/api/client';

// ============================================================================
// Types
// ============================================================================

/**
 * Single permission action from the server
 */
export interface FormAction {
  /** Action key (e.g., 'add', 'edit', 'delete', 'view', 'custom_action') */
  key: string;
  /** Display title for the action button */
  title: string;
  /** Action URI (API endpoint) */
  uri?: string;
  /** Action type ('page', 'post', 'dialog', etc.) */
  type?: 'page' | 'post' | 'dialog' | 'download' | 'confirm';
}

/**
 * Form Interface (fi) object - maps action keys to action handlers
 * 
 * Each property is either:
 * - A function that executes the action, with a `title` property
 * - undefined if the user doesn't have permission
 */
export interface FormInterface {
  // Standard CRUD actions
  add?: FormActionHandler;
  edit?: FormActionHandler;
  delete?: FormActionHandler;
  view?: FormActionHandler;
  
  // Custom actions (dynamic)
  [key: string]: FormActionHandler | undefined;
}

/**
 * Action handler function with title property
 */
export interface FormActionHandler {
  /** Execute the action */
  (params?: Record<string, unknown>): Promise<unknown>;
  /** Display title */
  title: string;
  /** Action type */
  type?: string;
  /** Original URI */
  uri?: string;
}

/**
 * Raw response from the server for form info
 */
interface FormInfoResponse {
  /** Array of actions: [key, title, uri, type] */
  actions?: [string, string, string, string][];
  /** Form title */
  title?: string;
  /** Additional metadata */
  [key: string]: unknown;
}

/**
 * Hook return value
 */
export interface UseFormInterfaceResult {
  /** The form interface object with permission-gated actions */
  fi: FormInterface;
  /** Whether the form info is being loaded */
  loading: boolean;
  /** Error if form info fetch failed */
  error: Error | null;
  /** Refetch form info */
  refetch: () => Promise<void>;
  /** Check if a specific action is permitted */
  hasPermission: (action: string) => boolean;
  /** Get all available action keys */
  availableActions: string[];
}

// ============================================================================
// Hook Implementation
// ============================================================================

/**
 * Create an action handler from server action definition
 */
function createActionHandler(
  action: FormAction,
  formPath: string
): FormActionHandler {
  const handler = async (params?: Record<string, unknown>) => {
    const uri = action.uri || `${formPath}$${action.key}`;
    
    switch (action.type) {
      case 'page':
        // Navigate to page (handled by caller)
        return { _navigate: uri, params };
        
      case 'dialog':
        // Open dialog (handled by caller)
        return { _dialog: uri, params };
        
      case 'download':
        // Download file
        window.open(`/b/${uri}?${new URLSearchParams(params as Record<string, string>)}`, '_blank');
        return { success: true };
        
      case 'confirm':
      case 'post':
      default:
        // Make API call
        return apiPost(uri, { p: params || {}, d: {} });
    }
  };
  
  // Add title property to the function
  handler.title = action.title;
  handler.type = action.type;
  handler.uri = action.uri;
  
  return handler;
}

/**
 * Hook to fetch and manage form-level permissions
 * 
 * @param formPath - The form path (e.g., 'ap/dealer_list')
 * @param options - Additional options
 */
export function useFormInterface(
  formPath: string,
  options: {
    /** Skip fetching (for static/demo mode) */
    skip?: boolean;
    /** Initial actions (for demo/testing) */
    initialActions?: FormAction[];
  } = {}
): UseFormInterfaceResult {
  const [loading, setLoading] = useState(!options.skip);
  const [error, setError] = useState<Error | null>(null);
  const [actions, setActions] = useState<FormAction[]>(options.initialActions || []);
  
  // Fetch form info from server
  const fetchFormInfo = useCallback(async () => {
    if (options.skip || !formPath) {
      setLoading(false);
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // Biruni returns form info at path$info endpoint
      const response = await apiPost<FormInfoResponse>(`${formPath}$info`, {
        p: {},
        d: {},
      });
      
      // Parse actions array: [[key, title, uri, type], ...]
      if (response.actions && Array.isArray(response.actions)) {
        const parsedActions: FormAction[] = response.actions.map(
          ([key, title, uri, type]) => ({
            key,
            title,
            uri,
            type: type as FormAction['type'],
          })
        );
        setActions(parsedActions);
      }
    } catch (err) {
      console.error('[useFormInterface] Failed to fetch form info:', err);
      setError(err instanceof Error ? err : new Error('Failed to fetch form info'));
    } finally {
      setLoading(false);
    }
  }, [formPath, options.skip]);
  
  // Fetch on mount
  useEffect(() => {
    fetchFormInfo();
  }, [fetchFormInfo]);
  
  // Build the fi object from actions
  const fi = useMemo<FormInterface>(() => {
    const result: FormInterface = {};
    
    for (const action of actions) {
      result[action.key] = createActionHandler(action, formPath);
    }
    
    return result;
  }, [actions, formPath]);
  
  // Check if a specific action is permitted
  const hasPermission = useCallback(
    (action: string) => !!fi[action],
    [fi]
  );
  
  // Get all available action keys
  const availableActions = useMemo(
    () => actions.map(a => a.key),
    [actions]
  );
  
  return {
    fi,
    loading,
    error,
    refetch: fetchFormInfo,
    hasPermission,
    availableActions,
  };
}

// ============================================================================
// Demo/Testing Utilities
// ============================================================================

/**
 * Create a demo fi object for testing
 */
export function createDemoFormInterface(
  actions: Array<{ key: string; title: string }>
): FormInterface {
  const fi: FormInterface = {};
  
  for (const action of actions) {
    const handler: FormActionHandler = async (params) => {
      console.log(`[Demo] Action ${action.key} called with:`, params);
      return { success: true };
    };
    handler.title = action.title;
    fi[action.key] = handler;
  }
  
  return fi;
}

/**
 * Standard CRUD actions for demo
 */
export const DEMO_CRUD_ACTIONS: Array<{ key: string; title: string }> = [
  { key: 'add', title: 'Add' },
  { key: 'edit', title: 'Edit' },
  { key: 'delete', title: 'Delete' },
  { key: 'view', title: 'View' },
];

export default useFormInterface;
