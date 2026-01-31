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
} from 'lucide-react';
import { useGridContext } from './GridContext';
import { ColumnManager } from './ColumnManager';
import { Button } from '../button';
import { cn } from '@/lib/utils';

// ============================================================================
// Styles
// ============================================================================

const toolbarStyles = {
  container: {
    dark: 'bg-gray-900/50 border-gray-800/50',
    light: 'bg-gray-50/80 border-gray-200',
  },
  input: {
    dark: 'bg-gray-800/50 border-gray-700 text-gray-200 placeholder-gray-500 focus:border-purple-500/50 focus:ring-purple-500/20',
    light: 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20',
  },
  button: {
    dark: 'text-gray-400 hover:text-white hover:bg-gray-800',
    light: 'text-gray-500 hover:text-gray-900 hover:bg-gray-100',
  },
  badge: {
    dark: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    light: 'bg-purple-50 text-purple-600 border-purple-200',
  },
};

// ============================================================================
// Component
// ============================================================================

export const GridToolbar = memo(function GridToolbar() {
  const ctx = useGridContext();
  const { isDark, schema } = ctx;
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Local state for dropdowns
  const [showExportMenu, setShowExportMenu] = useState(false);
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
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showExportMenu]);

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
            className="gap-1.5 h-8 bg-purple-600 hover:bg-purple-700 text-white"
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
                schema.actions?.delete?.onClick?.(rows[0]);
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
                  ? 'bg-purple-500/20 text-purple-400'
                  : 'bg-purple-50 text-purple-600'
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
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'bg-purple-50 text-purple-600'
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
                    'absolute right-0 top-full mt-1 z-50 min-w-[140px] rounded-lg border shadow-xl overflow-hidden',
                    isDark
                      ? 'bg-gray-900 border-gray-700'
                      : 'bg-white border-gray-200'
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

        {/* Settings/Row Size Button */}
        <div className="relative group">
          <button
            className={cn(
              'p-2 rounded-lg transition-all',
              toolbarStyles.button[isDark ? 'dark' : 'light']
            )}
            title="Настройки"
          >
            <Settings2 size={16} />
          </button>
          
          {/* Settings Dropdown */}
          <div
            className={cn(
              'absolute right-0 top-full mt-1 z-50 min-w-[160px] rounded-lg border shadow-xl overflow-hidden',
              'opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all',
              isDark
                ? 'bg-gray-900 border-gray-700'
                : 'bg-white border-gray-200'
            )}
          >
            <div
              className={cn(
                'px-3 py-2 text-[10px] font-semibold uppercase tracking-wider',
                isDark ? 'text-gray-500 bg-gray-800/50' : 'text-gray-400 bg-gray-50'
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
                      ? 'bg-purple-500/20 text-purple-400'
                      : 'bg-purple-50 text-purple-600'
                    : isDark
                      ? 'hover:bg-gray-800 text-gray-300'
                      : 'hover:bg-gray-50 text-gray-700'
                )}
              >
                {size === 'compact' && 'Компактный'}
                {size === 'default' && 'Стандартный'}
                {size === 'comfortable' && 'Просторный'}
              </button>
            ))}
          </div>
        </div>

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
