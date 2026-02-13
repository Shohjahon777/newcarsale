"use client";

import React, { useEffect, useMemo, useCallback, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useTabsStore } from '@/stores/tabs';
import { useThemeStore } from '@/stores/theme';
import { EnterpriseGrid } from '@/components/ui/grid';
import { Button, EmptyState, LoadingSpinner, ConfirmModal } from '@/components/ui';
import { DynamicFormModal } from '@/components/ui/DynamicFormModal';
import { toast } from '@/components/ui/toast';
import { getFormConfig, FORM_REGISTRY } from '@/config/formRegistry';
import { apiPost, type ModalAction } from '@/lib/api/client';
import { useCrud } from '@/hooks/useCrud';
import { useFormPermissions } from '@/hooks/useFormPermissions';
import { cn } from '@/lib/utils';
import type { GridSchema, MenuItem } from '@/types';

// ============================================================================
// CRM Route Mapping
// ============================================================================

const CUSTOM_PAGE_ROUTES: Record<string, string> = {
  'ap/leads':             '/crm/leads',
  'ap/lead':              '/crm/leads',
  'ap/lead_source_list':  '/crm/settings/sources',
  'ap/lead_status_list':  '/crm/settings/statuses',
  'ap/kpicrm_list':       '/crm/dashboard',
  'ap/web_leads':         '/crm/leads',
};

// ============================================================================
// Custom Action Button Component
// ============================================================================

/**
 * Renders a single custom action button from &model response.
 * Handles different action types:
 *   - type 'S' or '' with no URI: POST to basePath with action key
 *   - type 'S' with URI: navigate to URI (submit form)
 *   - type 'D': open dialog/page at URI
 *   - type 'R': navigate/replace to URI
 */
function CustomActionButton({
  action,
  basePath,
  onSuccess,
  isDark,
}: {
  action: ModalAction;
  basePath: string;
  onSuccess: () => void;
  isDark: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = useCallback(async () => {
    const { key, uri, type } = action;

    // If URI points to a page, navigate there
    if (uri && (type === 'D' || type === 'R' || type === 'C')) {
      router.push(uri);
      return;
    }

    // If URI is a server endpoint (type 'S'), navigate
    if (uri && type === 'S') {
      router.push(uri);
      return;
    }

    // Default: POST to basePath with the action key
    setLoading(true);
    try {
      await apiPost(`${basePath}$${key}`, { p: {}, d: {} });
      toast.success(`${action.title}: выполнено`);
      onSuccess();
    } catch (err) {
      toast.error(`${action.title}: ${err instanceof Error ? err.message : 'ошибка'}`);
    } finally {
      setLoading(false);
    }
  }, [action, basePath, router, onSuccess]);

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn(
        'gap-1.5 h-8 rounded-xl text-xs',
        isDark
          ? 'border-white/10 hover:bg-white/[0.06] text-gray-300'
          : 'border-gray-200 hover:bg-gray-50 text-gray-700'
      )}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? (
        <span className="h-3 w-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {action.title}
    </Button>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export default function DynamicFormPage() {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const { menus, biruniLangs } = useAuth();
  const { addTab } = useTabsStore();
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  // Confirm dialog state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Record<string, unknown> | null>(null);

  // Extract form path from URL params
  const formPath = useMemo(() => {
    if (!params?.form) return '';
    return Array.isArray(params.form) ? params.form.join('/') : params.form;
  }, [params?.form]);

  // Redirect to custom page if one exists for this form path
  useEffect(() => {
    if (formPath && CUSTOM_PAGE_ROUTES[formPath]) {
      router.replace(CUSTOM_PAGE_ROUTES[formPath]);
    }
  }, [formPath, router]);

  // Find menu item for this form to get the title
  const menuItem = useMemo((): MenuItem | null => {
    if (!pathname || !menus) return null;

    const findInTree = (items: MenuItem[]): MenuItem | null => {
      for (const item of items) {
        if (item.url === pathname) return item;
        if (item.children) {
          const found = findInTree(item.children);
          if (found) return found;
        }
      }
      return null;
    };

    return findInTree(menus);
  }, [menus, pathname]);

  // Get form configuration
  const config = useMemo(() => {
    if (!formPath) return null;
    return getFormConfig(formPath);
  }, [formPath]);

  // Add tab when page loads
  useEffect(() => {
    if (menuItem && pathname) {
      addTab({
        id: menuItem.id,
        title: menuItem.name,
        path: pathname,
      });
    }
  }, [menuItem, pathname, addTab]);

  // Fetch form permissions from &model endpoint
  const permissions = useFormPermissions(formPath);

  // Derive base path and ID field from config
  const basePath = useMemo(() => {
    if (!config) return '';
    return config.queryPath.replace(/\$list$/, '').replace(/&table$/, '');
  }, [config]);

  const idField = useMemo(() => {
    if (!config) return 'id';
    const required = config.requiredFields;
    if (required && required.length > 0) {
      const firstId = required.find(f => f.endsWith('_id')) || required[0];
      return firstId;
    }
    return 'id';
  }, [config]);

  // Set up CRUD operations
  const crud = useCrud({
    basePath,
    queryKey: config ? [config.queryPath] : [],
    idField,
    onAddSuccess: () => {
      toast.success('Запись успешно добавлена');
    },
    onEditSuccess: () => {
      toast.success('Запись успешно обновлена');
    },
    onDeleteSuccess: () => {
      toast.success('Запись удалена');
    },
    onError: (error) => {
      toast.error(error.message || 'Произошла ошибка');
    },
  });

  // Refresh callback for custom actions
  const handleRefresh = useCallback(() => {
    crud.reset();
  }, [crud]);

  // Build custom action buttons from &model response
  const customActionButtons = useMemo(() => {
    if (!permissions.customActions || permissions.customActions.length === 0) return null;

    return (
      <div className="flex items-center gap-1.5">
        {permissions.customActions.map((action) => (
          <CustomActionButton
            key={action.key}
            action={action}
            basePath={basePath}
            onSuccess={handleRefresh}
            isDark={isDark}
          />
        ))}
      </div>
    );
  }, [permissions.customActions, basePath, handleRefresh, isDark]);

  // Build schema with CRUD actions filtered by server permissions
  const schemaWithActions = useMemo(() => {
    if (!config) return null;

    // Only show actions that the server permits via &model response.
    const showAdd = config.actions?.add && (permissions.isLoading || permissions.canAdd);
    const showEdit = config.actions?.edit && (permissions.isLoading || permissions.canEdit);
    const showDelete = config.actions?.delete && (permissions.isLoading || permissions.canDelete);

    const schema: GridSchema<unknown> = {
      ...config,
      toolbar: {
        ...config.toolbar,
        // Inject custom action buttons from &model into toolbar left slot
        left: customActionButtons,
      },
      actions: {
        ...config.actions,
        add: showAdd ? {
          ...config.actions!.add,
          onClick: async () => {
            crud.openAdd();
          },
        } : undefined,
        edit: showEdit ? {
          ...config.actions!.edit,
          onClick: async (row: unknown) => {
            crud.openEdit(row as Record<string, unknown>);
          },
        } : undefined,
        delete: showDelete ? {
          ...config.actions!.delete,
          onClick: async (row: unknown) => {
            const r = row as Record<string, unknown>;
            setDeleteTarget(r);
            setConfirmOpen(true);
          },
        } : undefined,
        row: config.actions?.row?.map((action) => ({
          ...action,
          onClick: (row: unknown) => {
            action.onClick(row);
          },
        })),
      },
    };

    return schema;
  }, [config, crud, customActionButtons, permissions.isLoading, permissions.canAdd, permissions.canEdit, permissions.canDelete]);

  // Handle delete confirmation
  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    const idValue = deleteTarget[idField];
    if (idValue !== undefined) {
      await crud.delete({ [idField]: idValue });
    }
    setDeleteTarget(null);
  }, [deleteTarget, idField, crud]);

  // Handle row double-click (only if user has edit permission)
  const handleRowDoubleClick = useCallback((row: unknown) => {
    if (config?.actions?.edit && permissions.canEdit) {
      crud.openEdit(row as Record<string, unknown>);
    }
  }, [config?.actions?.edit, permissions.canEdit, crud]);

  // Handle modal success (close modal and refresh grid)
  const handleFormSuccess = useCallback(() => {
    crud.close();
  }, [crud]);

  // Loading state while checking for config
  if (!formPath) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoadingSpinner />
      </div>
    );
  }

  // No config found - form not yet implemented
  if (!config || !schemaWithActions) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8"
      >
        <EmptyState
          variant="no-results"
          title="Форма в разработке"
          description={`Путь: ${formPath}. Эта страница пока не перенесена в новую систему.`}
        />

        {process.env.NODE_ENV === 'development' && (
          <div className={cn(
            "mt-8 p-4 rounded-lg border text-xs font-mono",
            isDark ? "bg-gray-900 border-gray-800 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-600"
          )}>
            <p className="mb-2 font-semibold">Доступные формы ({Object.keys(FORM_REGISTRY).length}):</p>
            <ul className="space-y-1 max-h-64 overflow-y-auto">
              {Object.keys(FORM_REGISTRY).sort().map((path) => (
                <li key={path}>
                  <button
                    onClick={() => router.push(`/${path}`)}
                    className="text-blue-400 hover:underline"
                  >
                    /{path}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>
    );
  }

  const title = menuItem?.name || permissions.title || schemaWithActions.name || formPath;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full gap-4"
    >
      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between">
        <div>
          <h1 className={cn(
            "text-xl font-bold",
            isDark ? "text-white" : "text-gray-900"
          )}>
            {title}
          </h1>
          <p className={cn(
            "text-xs mt-0.5 font-mono",
            isDark ? "text-gray-600" : "text-gray-400"
          )}>
            {formPath}
          </p>
        </div>
        {permissions.isLoading && (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </header>

      {/* Grid */}
      <div className="flex-grow min-h-0">
        <EnterpriseGrid
          schema={schemaWithActions}
          onRowDoubleClick={handleRowDoubleClick}
        />
      </div>

      {/* Dynamic Form Modal */}
      <DynamicFormModal
        isOpen={crud.state.isOpen}
        onClose={crud.close}
        schema={config}
        editingItem={crud.state.editingItem as Record<string, unknown> | null}
        onSuccess={handleFormSuccess}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null); }}
        onConfirm={handleConfirmDelete}
        title="Удаление записи"
        message="Вы уверены, что хотите удалить эту запись? Это действие нельзя отменить."
        confirmText="Удалить"
        cancelText="Отмена"
        variant="danger"
        isLoading={crud.isDeleting}
      />
    </motion.div>
  );
}
