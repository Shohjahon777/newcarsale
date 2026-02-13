"use client";

import React, { useState, useCallback, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  Filter,
  RefreshCw,
  Download,
  Settings2,
  Columns3,
  FileSpreadsheet,
  FileText,
  Plus,
  Trash2,
  ChevronDown,
  Maximize2,
  Minimize2,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useGridContext } from './GridContext';
import { ColumnManager } from './ColumnManager';
import { ColumnSettingsModal } from './ColumnSettingsModal';
import { Button } from '../button';
import { cn } from '@/lib/utils';

// ============================================================================
// Styles
// ============================================================================

const toolbarStyles = {
  container: {
    dark: 'bg-white/[0.02] border-white/[0.04]',
    light: 'bg-white/40 border-gray-200/40',
  },
  input: {
    dark: 'bg-white/[0.04] border-white/[0.08] text-gray-200 placeholder-gray-500 focus:border-blue-500/50 focus:ring-blue-500/20',
    light: 'bg-white/80 border-gray-200/80 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:ring-blue-400/20',
  },
  button: {
    dark: 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.06]',
    light: 'text-gray-400 hover:text-gray-700 hover:bg-gray-100/80',
  },
  badge: {
    dark: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    light: 'bg-blue-50 text-blue-600 border-blue-200',
  },
};

// ============================================================================
// Component
// ============================================================================

export const GridToolbar = memo(function GridToolbar() {
  const ctx = useGridContext();
  const { isDark, schema } = ctx;
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Local state for dropdowns and modals
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keyboard shortcut for search (Ctrl+/)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showExportMenu) {
        setShowExportMenu(false);
      }
      if (showSettingsMenu) {
        setShowSettingsMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showExportMenu, showSettingsMenu]);

  // Handle export
  const handleExport = useCallback(async (format: 'excel' | 'csv') => {
    setShowExportMenu(false);
    if (format === 'excel') {
      await ctx.exportToExcel();
    } else {
      await ctx.exportToCsv();
    }
  }, [ctx]);

  // Handle fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  // Count active filters
  const activeFilterCount = ctx.filters.length + Object.keys(ctx.columnSearchValues).length;

  // Get toolbar config
  const toolbarConfig = schema.toolbar || {
    search: true,
    filters: true,
    columns: true,
    export: true,
    refresh: true,
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 px-4 py-3 border-b',
        toolbarStyles.container[isDark ? 'dark' : 'light']
      )}
    >
      {/* Left Side - Search + Actions */}
      <div className="flex items-center gap-3 flex-1">
        {/* Search Input */}
        {toolbarConfig.search !== false && (
          <div className="relative max-w-xs w-full">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Поиск..."
              value={ctx.search}
              onChange={(e) => ctx.setSearch(e.target.value)}
              className={cn(
                'w-full pl-9 pr-16 py-1.5 rounded-lg text-xs transition-all outline-none border focus:ring-2',
                toolbarStyles.input[isDark ? 'dark' : 'light']
              )}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {ctx.search && (
                <button
                  onClick={() => ctx.setSearch('')}
                  className="p-0.5 rounded text-gray-500 hover:text-gray-300 transition-colors"
                >
                  <X size={12} />
                </button>
              )}
              <kbd
                className={cn(
                  'hidden sm:inline-flex text-[9px] px-1.5 py-0.5 rounded border font-mono',
                  isDark
                    ? 'bg-gray-800 border-gray-700 text-gray-500'
                    : 'bg-gray-100 border-gray-200 text-gray-400'
                )}
              >
                Ctrl+/
              </kbd>
            </div>
          </div>
        )}

        {/* Add Button */}
        {schema.actions?.add && (
          <Button
            variant="default"
            size="sm"
            className="gap-1.5 h-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
            onClick={() => schema.actions?.add?.onClick?.()}
          >
            <Plus size={14} />
            <span className="hidden sm:inline">
              {schema.actions.add.label || 'Добавить'}
            </span>
          </Button>
        )}

        {/* Bulk Delete Button */}
        {schema.actions?.delete && ctx.selection.has && (
          <Button
            variant="destructive"
            size="sm"
            className="gap-1.5 h-8"
            onClick={() => {
              const rows = ctx.selection.rows();
              if (rows.length > 0) {
                schema.actions?.delete?.onClick?.(rows.length === 1 ? rows[0] : rows);
              }
            }}
          >
            <Trash2 size={14} />
            <span className="hidden sm:inline">
              Удалить ({ctx.selection.size})
            </span>
          </Button>
        )}

        {/* Custom toolbar left content */}
        {toolbarConfig.left}
      </div>

      {/* Right Side - Tools */}
      <div className="flex items-center gap-1">
        {/* Filter Button */}
        {toolbarConfig.filters !== false && schema.filters && schema.filters.length > 0 && (
          <button
            onClick={() => ctx.setShowFilters(!ctx.showFilters)}
            className={cn(
              'relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all',
              ctx.showFilters
                ? isDark
                  ? 'bg-blue-500/10 text-blue-400'
                  : 'bg-blue-50 text-blue-600'
                : toolbarStyles.button[isDark ? 'dark' : 'light']
            )}
          >
            <Filter size={14} />
            <span className="hidden sm:inline">Фильтры</span>
            {activeFilterCount > 0 && (
              <span
                className={cn(
                  'min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-[10px] font-bold border',
                  toolbarStyles.badge[isDark ? 'dark' : 'light']
                )}
              >
                {activeFilterCount}
              </span>
            )}
          </button>
        )}

        {/* Column Manager Button */}
        {toolbarConfig.columns !== false && (
          <div className="relative">
            <button
              onClick={() => ctx.setShowColumnManager(!ctx.showColumnManager)}
              className={cn(
                'p-2 rounded-lg transition-all',
                ctx.showColumnManager
                  ? isDark
                    ? 'bg-blue-500/10 text-blue-400'
                    : 'bg-blue-50 text-blue-600'
                  : toolbarStyles.button[isDark ? 'dark' : 'light']
              )}
              title="Колонки"
            >
              <Columns3 size={16} />
            </button>
            <ColumnManager />
          </div>
        )}

        {/* Export Button */}
        {toolbarConfig.export !== false && (
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowExportMenu(!showExportMenu);
              }}
              disabled={ctx.isExporting}
              className={cn(
                'p-2 rounded-lg transition-all',
                toolbarStyles.button[isDark ? 'dark' : 'light'],
                ctx.isExporting && 'opacity-50 cursor-wait'
              )}
              title="Экспорт"
            >
              <Download size={16} className={ctx.isExporting ? 'animate-pulse' : ''} />
            </button>

            <AnimatePresence>
              {showExportMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    'absolute right-0 top-full mt-1 z-50 min-w-[140px] rounded-xl border shadow-xl overflow-hidden backdrop-blur-2xl',
                    isDark
                      ? 'bg-gray-900/90 border-white/[0.1]'
                      : 'bg-white/95 border-gray-200/80'
                  )}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => handleExport('excel')}
                    className={cn(
                      'w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors',
                      isDark
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    )}
                  >
                    <FileSpreadsheet size={14} className="text-green-500" />
                    Excel (.xlsx)
                  </button>
                  <button
                    onClick={() => handleExport('csv')}
                    className={cn(
                      'w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors',
                      isDark
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    )}
                  >
                    <FileText size={14} className="text-blue-500" />
                    CSV (.csv)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Refresh Button */}
        {toolbarConfig.refresh !== false && (
          <button
            onClick={() => ctx.refresh()}
            disabled={ctx.isFetching}
            className={cn(
              'p-2 rounded-lg transition-all',
              toolbarStyles.button[isDark ? 'dark' : 'light'],
              ctx.isFetching && 'cursor-wait'
            )}
            title="Обновить"
          >
            <RefreshCw size={16} className={ctx.isFetching ? 'animate-spin' : ''} />
          </button>
        )}

        {/* Settings Button with Dropdown */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowSettingsMenu(!showSettingsMenu);
            }}
            className={cn(
              'p-2 rounded-lg transition-all',
              showSettingsMenu
                ? isDark
                  ? 'bg-blue-500/10 text-blue-400'
                  : 'bg-blue-50 text-blue-600'
                : toolbarStyles.button[isDark ? 'dark' : 'light']
            )}
            title="Настройки таблицы"
          >
            <Settings2 size={16} />
          </button>
          
          {/* Professional Settings Dropdown */}
          <AnimatePresence>
            {showSettingsMenu && (
              <motion.div
                initial={{ opacity: 0, y: -5, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={cn(
                  'absolute right-0 top-full mt-1 z-50 min-w-[180px] rounded-xl border shadow-xl overflow-hidden backdrop-blur-2xl',
                  isDark
                    ? 'bg-gray-900/90 border-white/[0.1]'
                    : 'bg-white/95 border-gray-200/80'
                )}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Column Settings */}
                <button
                  onClick={() => {
                    setShowColumnSettings(true);
                    setShowSettingsMenu(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2.5 text-xs transition-colors',
                    isDark
                      ? 'hover:bg-gray-800 text-gray-300'
                      : 'hover:bg-gray-50 text-gray-700'
                  )}
                >
                  <Columns3 size={14} />
                  Настройка колонок...
                </button>

                {/* Sort */}
                <button
                  onClick={() => {
                    setShowSettingsMenu(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2.5 text-xs transition-colors',
                    isDark
                      ? 'hover:bg-gray-800 text-gray-300'
                      : 'hover:bg-gray-50 text-gray-700'
                  )}
                >
                  <SlidersHorizontal size={14} />
                  Сортировка...
                </button>

                {/* Advanced Filter */}
                {schema.filters && schema.filters.length > 0 && (
                  <button
                    onClick={() => {
                      ctx.setShowFilters(!ctx.showFilters);
                      setShowSettingsMenu(false);
                    }}
                    className={cn(
                      'w-full flex items-center gap-2 px-3 py-2.5 text-xs transition-colors',
                      isDark
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    )}
                  >
                    <Filter size={14} />
                    Расширенный фильтр...
                  </button>
                )}

                {/* Divider */}
                <div className={cn(
                  'my-1 border-t',
                  isDark ? 'border-gray-800' : 'border-gray-100'
                )} />

                {/* Export Options */}
                <button
                  onClick={() => {
                    handleExport('excel');
                    setShowSettingsMenu(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2.5 text-xs transition-colors',
                    isDark
                      ? 'hover:bg-gray-800 text-gray-300'
                      : 'hover:bg-gray-50 text-gray-700'
                  )}
                >
                  <FileSpreadsheet size={14} className="text-green-500" />
                  Экспорт в Excel
                </button>

                <button
                  onClick={() => {
                    handleExport('csv');
                    setShowSettingsMenu(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2.5 text-xs transition-colors',
                    isDark
                      ? 'hover:bg-gray-800 text-gray-300'
                      : 'hover:bg-gray-50 text-gray-700'
                  )}
                >
                  <FileText size={14} className="text-blue-500" />
                  Экспорт в CSV
                </button>

                {/* Divider */}
                <div className={cn(
                  'my-1 border-t',
                  isDark ? 'border-gray-800' : 'border-gray-100'
                )} />

                {/* Row Size */}
                <div
                  className={cn(
                    'px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider',
                    isDark ? 'text-gray-500' : 'text-gray-400'
                  )}
                >
                  Размер строк
                </div>
                {(['compact', 'default', 'comfortable'] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => ctx.setRowSize(size)}
                    className={cn(
                      'w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors',
                      ctx.rowSize === size
                        ? isDark
                          ? 'bg-blue-500/10 text-blue-400'
                          : 'bg-blue-50 text-blue-600'
                        : isDark
                          ? 'hover:bg-white/[0.04] text-gray-300'
                          : 'hover:bg-gray-50 text-gray-700'
                    )}
                  >
                    {size === 'compact' && 'Компактный'}
                    {size === 'default' && 'Стандартный'}
                    {size === 'comfortable' && 'Просторный'}
                  </button>
                ))}

                {/* Divider */}
                <div className={cn(
                  'my-1 border-t',
                  isDark ? 'border-gray-800' : 'border-gray-100'
                )} />

                {/* Reset */}
                <button
                  onClick={() => {
                    ctx.resetColumns();
                    ctx.clearFilters();
                    setShowSettingsMenu(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2.5 text-xs transition-colors',
                    isDark
                      ? 'hover:bg-gray-800 text-gray-400'
                      : 'hover:bg-gray-50 text-gray-500'
                  )}
                >
                  <RotateCcw size={14} />
                  Сбросить настройки
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Column Settings Modal */}
        <ColumnSettingsModal
          isOpen={showColumnSettings}
          onClose={() => setShowColumnSettings(false)}
        />

        {/* Fullscreen Button */}
        {toolbarConfig.fullscreen !== false && (
          <button
            onClick={toggleFullscreen}
            className={cn(
              'p-2 rounded-lg transition-all',
              toolbarStyles.button[isDark ? 'dark' : 'light']
            )}
            title={isFullscreen ? 'Выйти из полноэкранного режима' : 'Полноэкранный режим'}
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        )}

        {/* Custom toolbar right content */}
        {toolbarConfig.right}
      </div>
    </div>
  );
});
