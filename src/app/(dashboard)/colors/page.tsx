/**
 * Colors Page
 *
 * CRUD interface for managing vehicle colors.
 * Uses EnterpriseGrid and framework components.
 */

'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { EnterpriseGrid, Button, EmptyState, ConfirmModal } from '@/components/ui';
import { ColorModal } from './ColorModal';
import { useDelete } from '@/hooks/useMutation';
import { useTabsStore } from '@/stores/tabs';
import { useTranslations } from '@/lib/i18n';
import { colorsTranslations } from '@/lib/i18n/translations/colors';
import { colorListConfig, type Color } from '@/config/forms/ap/color_list';

// ============================================================================
// Component
// ============================================================================

export default function ColorsPage() {
  const t = useTranslations(colorsTranslations);
  const pathname = usePathname();
  const { addTab } = useTabsStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingColor, setEditingColor] = useState<Color | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Color | Color[] | null>(null);

  useEffect(() => {
    addTab({
      id: 'colors',
      title: t.pageTitle,
      path: pathname,
    });
  }, [addTab, t.pageTitle, pathname]);

  const deleteMutation = useDelete('ap/color', {
    invalidateKeys: ['ap/color$list'],
    onSuccess: () => setDeleteTarget(null),
  });

  const handleAdd = useCallback(() => {
    setEditingColor(null);
    setIsModalOpen(true);
  }, []);

  const handleEdit = useCallback((row: unknown) => {
    setEditingColor(row as Color);
    setIsModalOpen(true);
  }, []);

  const handleDelete = useCallback((row: unknown) => {
    setDeleteTarget(row as Color);
  }, []);

  const handleDeleteSelected = useCallback((rows: Color[]) => {
    if (rows.length > 0) setDeleteTarget(rows);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setEditingColor(null);
  }, []);

  const handleModalSuccess = useCallback(() => {
    handleModalClose();
  }, [handleModalClose]);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    const ids = Array.isArray(deleteTarget)
      ? deleteTarget.map((c) => c.color_id)
      : (deleteTarget as Color).color_id;
    await deleteMutation.mutateAsync(ids);
  }, [deleteTarget, deleteMutation]);

  const schema = useMemo(
    () => ({
      ...colorListConfig,
      actions: {
        ...colorListConfig.actions,
        add: colorListConfig.actions?.add
          ? { ...colorListConfig.actions.add, onClick: handleAdd }
          : undefined,
        edit: colorListConfig.actions?.edit
          ? { ...colorListConfig.actions.edit, onClick: handleEdit }
          : undefined,
        delete: colorListConfig.actions?.delete
          ? {
              ...colorListConfig.actions.delete,
              onClick: handleDelete,
              confirm: false, // Use ConfirmModal instead of inline confirm
            }
          : undefined,
      },
    }),
    [handleAdd, handleEdit, handleDelete]
  );

  const deleteMessage = useMemo(() => {
    if (!deleteTarget) return '';
    if (Array.isArray(deleteTarget)) {
      return `Вы уверены, что хотите удалить ${deleteTarget.length} записей?`;
    }
    return `Вы уверены, что хотите удалить "${(deleteTarget as Color).name}"?`;
  }, [deleteTarget]);

  return (
    <div className="flex flex-col h-full p-6">
      <EnterpriseGrid
        schema={schema}
        onRowDoubleClick={handleEdit}
        emptyState={
          <EmptyState
            variant="no-results"
            title={t.noColors}
            action={
              <Button onClick={handleAdd}>
                {t.addColor}
              </Button>
            }
          />
        }
      />

      <ColorModal
        open={isModalOpen}
        onClose={handleModalClose}
        onSuccess={handleModalSuccess}
        color={editingColor}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Подтверждение удаления"
        message={deleteMessage}
        confirmText="Удалить"
        cancelText="Отмена"
        variant="danger"
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
