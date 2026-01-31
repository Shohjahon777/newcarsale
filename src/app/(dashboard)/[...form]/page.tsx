"use client";

import React, { useEffect, useMemo, useCallback, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useTabsStore } from '@/stores/tabs';
import { useThemeStore } from '@/stores/theme';
import { EnterpriseGrid } from '@/components/ui/grid';
import { EmptyState, LoadingSpinner } from '@/components/ui';
import { getFormConfig, hasFormConfig, FORM_REGISTRY } from '@/config/formRegistry';
import { useCrud } from '@/hooks/useCrud';
import { cn } from '@/lib/utils';
import type { GridSchema, MenuItem } from '@/types';

// ============================================================================
// Types
// ============================================================================

interface FormPageProps {
  params: {
    form?: string[];
  };
}

// ============================================================================
// Component
// ============================================================================

export default function DynamicFormPage() {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const { menus, biruniLangs } = useAuth();
  const { addTab } = useTabsStore();
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  
  // Extract form path from URL params
  const formPath = useMemo(() => {
    if (!params?.form) return '';
    return Array.isArray(params.form) ? params.form.join('/') : params.form;
  }, [params?.form]);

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

  // Set up CRUD operations
  const crud = useCrud({
    basePath: config?.queryPath?.replace('$list', '') || '',
    queryKey: config ? [config.queryPath] : [],
    idField: config?.getRowId ? 'id' : 'id',
    onAddSuccess: () => {
      // Could show a toast notification here
    },
    onEditSuccess: () => {
      // Could show a toast notification here
    },
    onDeleteSuccess: () => {
      // Could show a toast notification here
    },
  });

  // Build schema with CRUD actions
  const schemaWithActions = useMemo(() => {
    if (!config) return null;

    // Clone the config and add action handlers
    const schema: GridSchema<unknown> = {
      ...config,
      actions: {
        ...config.actions,
        add: config.actions?.add ? {
          ...config.actions.add,
          onClick: async () => {
            crud.openAdd();
            // In a real app, you would open a modal here
            console.log('Add action triggered');
          },
        } : undefined,
        edit: config.actions?.edit ? {
          ...config.actions.edit,
          onClick: async (row: unknown) => {
            crud.openEdit(row as Record<string, unknown>);
            // In a real app, you would open a modal here
            console.log('Edit action triggered', row);
          },
        } : undefined,
        delete: config.actions?.delete ? {
          ...config.actions.delete,
          onClick: async (row: unknown) => {
            const r = row as Record<string, unknown>;
            const idField = Object.keys(r).find(k => k.endsWith('_id')) || 'id';
            await crud.delete({ [idField]: r[idField] });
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
  }, [config, crud]);

  // Handle row double-click
  const handleRowDoubleClick = useCallback((row: unknown) => {
    if (config?.actions?.edit) {
      crud.openEdit(row as Record<string, unknown>);
      console.log('Edit on double-click:', row);
    }
  }, [config?.actions?.edit, crud]);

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
        
        {/* Debug info in development */}
        {process.env.NODE_ENV === 'development' && (
          <div className={cn(
            "mt-8 p-4 rounded-lg border text-xs font-mono",
            isDark ? "bg-gray-900 border-gray-800 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-600"
          )}>
            <p className="mb-2 font-semibold">Доступные формы:</p>
            <ul className="space-y-1">
              {Object.keys(FORM_REGISTRY).map((path) => (
                <li key={path}>
                  <button
                    onClick={() => router.push(`/${path}`)}
                    className="text-purple-400 hover:underline"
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

  const title = menuItem?.name || schemaWithActions.name || formPath;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full gap-4"
    >
      {/* Header */}
      <header className="flex-shrink-0">
        <h1 className={cn(
          "text-xl font-bold",
          isDark ? "text-white" : "text-gray-900"
        )}>
          {title}
        </h1>
        <p className={cn(
          "text-xs mt-0.5",
          isDark ? "text-gray-500" : "text-gray-400"
        )}>
          {biruniLangs?.['form_management'] || 'Управление данными'}
        </p>
      </header>

      {/* Grid */}
      <div className="flex-grow min-h-0">
        <EnterpriseGrid 
          schema={schemaWithActions}
          onRowDoubleClick={handleRowDoubleClick}
        />
      </div>

      {/* CRUD Modal placeholder - in a real app, this would be a modal component */}
      <AnimatePresence>
        {crud.state.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => crud.close()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "w-full max-w-lg p-6 rounded-2xl border shadow-2xl",
                isDark ? "bg-[#1e1e2d] border-gray-800" : "bg-white border-gray-200"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className={cn(
                "text-lg font-semibold mb-4",
                isDark ? "text-white" : "text-gray-900"
              )}>
                {crud.state.editingItem ? 'Редактирование' : 'Добавление'}
              </h2>
              
              <p className={cn(
                "text-sm mb-4",
                isDark ? "text-gray-400" : "text-gray-600"
              )}>
                Модальное окно формы будет реализовано в следующей итерации.
              </p>

              {crud.state.editingItem && (
                <pre className={cn(
                  "p-3 rounded-lg text-[10px] font-mono overflow-auto max-h-48 mb-4",
                  isDark ? "bg-gray-900 text-gray-400" : "bg-gray-50 text-gray-600"
                )}>
                  {JSON.stringify(crud.state.editingItem, null, 2)}
                </pre>
              )}

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => crud.close()}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                    isDark 
                      ? "bg-gray-800 text-gray-300 hover:bg-gray-700" 
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  Закрыть
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors"
                >
                  Сохранить
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
