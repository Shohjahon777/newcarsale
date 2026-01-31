/**
 * Colors Page
 * 
 * CRUD interface for managing vehicle colors.
 * Demonstrates enterprise patterns with clean code architecture.
 */

'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { 
  Palette, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Search, 
  X,
  ChevronLeft,
  ChevronRight,
  Edit2,
} from 'lucide-react';

// Components
import { Button, LoadingSpinner, EmptyState } from '@/components/ui';
import { ColorModal } from './ColorModal';

// Hooks
import { useQueryBuilder } from '@/hooks/useQueryBuilder';
import { useDelete } from '@/hooks/useMutation';

// Stores & Context
import { useThemeStore } from '@/stores/theme';
import { useTabsStore } from '@/stores/tabs';

// Translations & Config
import { useTranslations, commonTranslations } from '@/lib/i18n';
import { colorsTranslations } from '@/lib/i18n/translations/colors';

// Types & Validations
import type { Color } from '@/lib/validations/color';
import { colorColumns } from '@/lib/validations/color';

// ============================================================================
// Types
// ============================================================================

interface ColorRowProps {
  color: Color;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
  onEdit: (color: Color) => void;
  onDelete: (color: Color) => void;
  isDark: boolean;
}

// ============================================================================
// Sub-components
// ============================================================================

function ColorRow({ 
  color, 
  isSelected, 
  onToggleSelect, 
  onEdit, 
  onDelete,
  isDark 
}: ColorRowProps) {
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`
        border-t transition-colors cursor-pointer
        ${isDark 
          ? 'border-gray-700/50 hover:bg-gray-800/50' 
          : 'border-gray-200 hover:bg-gray-50'
        }
      `}
      onDoubleClick={() => onEdit(color)}
    >
      <td className="p-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(color.color_id)}
          onClick={(e) => e.stopPropagation()}
          className={`
            rounded transition-colors
            ${isDark 
              ? 'bg-gray-800 border-gray-600 text-purple-500' 
              : 'bg-white border-gray-300 text-purple-600'
            }
          `}
        />
      </td>
      <td className={`p-3 font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {color.name}
      </td>
      <td className="p-3">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded border shadow-sm"
            style={{ backgroundColor: color.hex_value || '#cccccc' }}
          />
          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {color.hex_value || '-'}
          </span>
        </div>
      </td>
      <td className={`p-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        {color.code}
      </td>
      <td className={`p-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
        {color.note || '-'}
      </td>
      <td className="p-3">
        <span
          className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${color.state === 'A'
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
            }
          `}
        >
          {color.state_name}
        </span>
      </td>
      <td className={`p-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        {color.pcode}
      </td>
      <td className="p-3 text-right">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(color);
            }}
            className={`
              p-2 rounded-lg transition-colors
              ${isDark 
                ? 'hover:bg-purple-500/20 text-purple-400' 
                : 'hover:bg-purple-50 text-purple-600'
              }
            `}
          >
            <Edit2 size={16} />
          </button>
          {color.color_id !== 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(color);
              }}
              className={`
                p-2 rounded-lg transition-colors
                ${isDark 
                  ? 'hover:bg-red-500/20 text-red-400' 
                  : 'hover:bg-red-50 text-red-600'
                }
              `}
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </td>
    </motion.tr>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export default function ColorsPage() {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  const t = useTranslations(colorsTranslations);
  const common = useTranslations(commonTranslations);
  const pathname = usePathname();
  const { addTab } = useTabsStore();

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingColor, setEditingColor] = useState<Color | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  // Add to tabs on mount
  useEffect(() => {
    addTab({
      id: 'colors',
      title: t.pageTitle,
      path: pathname,
    });
  }, [addTab, t.pageTitle, pathname]);

  // Query builder for fetching colors
  const query = useQueryBuilder<Color>('ap/color$list', {
    columns: [...colorColumns],
    searchFields: ['name', 'code', 'pcode'],
    defaultSort: ['name'],
    defaultLimit: 20,
  });

  // Delete mutation
  const deleteMutation = useDelete('ap/color', {
    invalidateKeys: ['ap/color$list'],
    onSuccess: () => {
      setSelectedIds(new Set());
    },
  });

  // =========================================================================
  // Handlers
  // =========================================================================

  const handleAdd = useCallback(() => {
    setEditingColor(null);
    setIsModalOpen(true);
  }, []);

  const handleEdit = useCallback((color: Color) => {
    setEditingColor(color);
    setIsModalOpen(true);
  }, []);

  const handleDelete = useCallback(async (color: Color) => {
    if (confirm(`${common.confirmDelete} "${color.name}"?`)) {
      await deleteMutation.mutateAsync(color.color_id);
    }
  }, [common.confirmDelete, deleteMutation]);

  const handleDeleteSelected = useCallback(async () => {
    if (selectedIds.size === 0) return;
    if (confirm(common.confirmDeleteMultiple)) {
      await deleteMutation.mutateAsync(Array.from(selectedIds));
    }
  }, [selectedIds, common.confirmDeleteMultiple, deleteMutation]);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setEditingColor(null);
  }, []);

  const handleModalSuccess = useCallback(() => {
    handleModalClose();
    query.refresh();
  }, [handleModalClose, query]);

  const toggleSelection = useCallback((id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const toggleAllSelection = useCallback(() => {
    if (selectedIds.size === query.data.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(query.data.map(c => c.color_id)));
    }
  }, [selectedIds.size, query.data]);

  // =========================================================================
  // Computed values
  // =========================================================================

  const allSelected = useMemo(() => 
    selectedIds.size === query.data.length && query.data.length > 0,
    [selectedIds.size, query.data.length]
  );

  // =========================================================================
  // Render
  // =========================================================================

  return (
    <div className={`min-h-screen p-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`
              p-3 rounded-xl
              ${isDark ? 'bg-purple-500/20' : 'bg-purple-100'}
            `}>
              <Palette size={24} className="text-purple-500" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {t.pageTitle}
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.pageSubtitle}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {selectedIds.size > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleDeleteSelected}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 size={16} className="mr-1" />
                    {common.delete} ({selectedIds.size})
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            <Button onClick={handleAdd}>
              <Plus size={16} className="mr-1" />
              {t.addColor}
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className={`
          p-4 rounded-2xl
          ${isDark 
            ? 'bg-gray-800/60 border border-gray-700/50' 
            : 'bg-white border border-gray-200 shadow-md'
          }
        `}>
          <div className="flex items-center gap-4">
            <div className="flex-1 max-w-sm relative">
              <Search 
                size={18} 
                className={`
                  absolute left-3 top-1/2 -translate-y-1/2
                  ${isDark ? 'text-gray-500' : 'text-gray-400'}
                `} 
              />
              <input
                type="text"
                placeholder={common.search}
                value={query.search}
                onChange={(e) => query.setSearch(e.target.value)}
                className={`
                  w-full pl-10 pr-4 py-2.5 rounded-xl transition-all
                  ${isDark 
                    ? 'bg-gray-900/50 border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' 
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-500'
                  }
                  border focus:outline-none focus:ring-2 focus:ring-purple-500/20
                `}
              />
              {query.search && (
                <button
                  onClick={() => query.setSearch('')}
                  className={`
                    absolute right-3 top-1/2 -translate-y-1/2
                    ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}
                  `}
                >
                  <X size={16} />
                </button>
              )}
            </div>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => query.clearFilters()}
            >
              {common.clear}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => query.refresh()}
            >
              <RefreshCw size={16} className={query.isLoading ? 'animate-spin' : ''} />
            </Button>
          </div>
        </div>

        {/* Data Table */}
        <div className={`
          rounded-2xl overflow-hidden
          ${isDark 
            ? 'bg-gray-800/60 border border-gray-700/50' 
            : 'bg-white border border-gray-200 shadow-md'
          }
        `}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={isDark ? 'bg-gray-900/50' : 'bg-gray-50'}>
                <tr>
                  <th className="w-10 p-3">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAllSelection}
                      className={`
                        rounded
                        ${isDark 
                          ? 'bg-gray-800 border-gray-600' 
                          : 'bg-white border-gray-300'
                        }
                      `}
                    />
                  </th>
                  <th className={`p-3 text-left font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t.colorName}
                  </th>
                  <th className={`p-3 text-left font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t.hexValue}
                  </th>
                  <th className={`p-3 text-left font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t.colorCode}
                  </th>
                  <th className={`p-3 text-left font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t.note}
                  </th>
                  <th className={`p-3 text-left font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {common.status}
                  </th>
                  <th className={`p-3 text-left font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t.priority}
                  </th>
                  <th className={`p-3 text-right font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {common.actions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {query.isLoading ? (
                  <tr>
                    <td colSpan={8} className="py-12">
                      <LoadingSpinner size="lg" text={common.loading} />
                    </td>
                  </tr>
                ) : query.data.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <EmptyState
                        variant="no-results"
                        title={t.noColors}
                        action={
                          <Button onClick={handleAdd}>
                            <Plus size={16} className="mr-1" />
                            {t.addColor}
                          </Button>
                        }
                      />
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {query.data.map((color) => (
                      <ColorRow
                        key={color.color_id}
                        color={color}
                        isSelected={selectedIds.has(color.color_id)}
                        onToggleSelect={toggleSelection}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        isDark={isDark}
                      />
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {query.totalPages > 1 && (
            <div className={`
              flex items-center justify-between p-4 border-t
              ${isDark ? 'border-gray-700/50' : 'border-gray-200'}
            `}>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {common.showing} {(query.page - 1) * query.limit + 1} - {Math.min(query.page * query.limit, query.count)} {common.of} {query.count} {common.entries}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={query.prevPage}
                  disabled={!query.hasPrevPage}
                >
                  <ChevronLeft size={16} />
                  {common.previous}
                </Button>
                <span className={`text-sm px-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {common.page} {query.page} {common.of} {query.totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={query.nextPage}
                  disabled={!query.hasNextPage}
                >
                  {common.next}
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Modal */}
        <ColorModal
          open={isModalOpen}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          color={editingColor}
        />
      </div>
    </div>
  );
}
