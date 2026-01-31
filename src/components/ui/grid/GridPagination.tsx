"use client";

import React, { memo, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { useGridContext } from './GridContext';
import { cn } from '@/lib/utils';

// ============================================================================
// Styles
// ============================================================================

const paginationStyles = {
  container: {
    dark: 'bg-gray-900/50 border-gray-800/50',
    light: 'bg-gray-50/80 border-gray-200',
  },
  button: {
    dark: 'text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30 disabled:hover:bg-transparent',
    light: 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent',
  },
  input: {
    dark: 'bg-gray-800 border-gray-700 text-gray-200 focus:border-purple-500',
    light: 'bg-white border-gray-200 text-gray-900 focus:border-purple-500',
  },
  select: {
    dark: 'bg-gray-800 border-gray-700 text-gray-200',
    light: 'bg-white border-gray-200 text-gray-900',
  },
};

// ============================================================================
// Page Sizes
// ============================================================================

const PAGE_SIZES = [10, 20, 50, 100];

// ============================================================================
// Component
// ============================================================================

export const GridPagination = memo(function GridPagination() {
  const ctx = useGridContext();
  const { isDark, count, page, limit, totalPages, setPage, setLimit, isFetching } = ctx;

  // Local state for page input
  const [pageInput, setPageInput] = useState(String(page));

  // Handle page input change
  const handlePageInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setPageInput(e.target.value);
    },
    []
  );

  // Handle page input blur/submit
  const handlePageInputSubmit = useCallback(() => {
    const newPage = parseInt(pageInput, 10);
    if (!isNaN(newPage) && newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    } else {
      setPageInput(String(page));
    }
  }, [pageInput, totalPages, setPage, page]);

  // Handle keyboard submit
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        handlePageInputSubmit();
      }
    },
    [handlePageInputSubmit]
  );

  // Sync page input with actual page
  React.useEffect(() => {
    setPageInput(String(page));
  }, [page]);

  // Calculate display range
  const startRecord = count === 0 ? 0 : (page - 1) * limit + 1;
  const endRecord = Math.min(page * limit, count);

  return (
    <div
      className={cn(
        'flex items-center justify-between px-4 py-2.5 border-t',
        paginationStyles.container[isDark ? 'dark' : 'light']
      )}
    >
      {/* Left - Record Count */}
      <div className="flex items-center gap-4">
        <span
          className={cn(
            'text-xs font-medium',
            isDark ? 'text-gray-400' : 'text-gray-500'
          )}
        >
          {count === 0 ? (
            'Нет записей'
          ) : (
            <>
              Показано{' '}
              <span className={isDark ? 'text-gray-200' : 'text-gray-900'}>
                {startRecord}–{endRecord}
              </span>{' '}
              из{' '}
              <span className={isDark ? 'text-gray-200' : 'text-gray-900'}>
                {count.toLocaleString('ru-RU')}
              </span>
            </>
          )}
        </span>

        {/* Page Size Selector */}
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'text-[10px] font-semibold uppercase tracking-wider',
              isDark ? 'text-gray-500' : 'text-gray-400'
            )}
          >
            Строк:
          </span>
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className={cn(
              'px-2 py-1 text-xs rounded border outline-none cursor-pointer transition-colors',
              paginationStyles.select[isDark ? 'dark' : 'light']
            )}
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center - Page Navigation */}
      <div className="flex items-center gap-1">
        {/* First Page */}
        <button
          onClick={() => setPage(1)}
          disabled={page === 1 || isFetching}
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            paginationStyles.button[isDark ? 'dark' : 'light']
          )}
          title="Первая страница"
        >
          <ChevronsLeft size={14} />
        </button>

        {/* Previous Page */}
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1 || isFetching}
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            paginationStyles.button[isDark ? 'dark' : 'light']
          )}
          title="Предыдущая страница"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Page Input */}
        <div className="flex items-center gap-2 px-2">
          <input
            type="text"
            value={pageInput}
            onChange={handlePageInputChange}
            onBlur={handlePageInputSubmit}
            onKeyDown={handleKeyDown}
            className={cn(
              'w-12 px-2 py-1 text-xs text-center rounded border outline-none transition-colors',
              paginationStyles.input[isDark ? 'dark' : 'light']
            )}
          />
          <span
            className={cn(
              'text-xs',
              isDark ? 'text-gray-500' : 'text-gray-400'
            )}
          >
            /
          </span>
          <span
            className={cn(
              'text-xs font-medium',
              isDark ? 'text-gray-300' : 'text-gray-600'
            )}
          >
            {totalPages}
          </span>
        </div>

        {/* Next Page */}
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages || isFetching}
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            paginationStyles.button[isDark ? 'dark' : 'light']
          )}
          title="Следующая страница"
        >
          <ChevronRight size={14} />
        </button>

        {/* Last Page */}
        <button
          onClick={() => setPage(totalPages)}
          disabled={page === totalPages || isFetching}
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            paginationStyles.button[isDark ? 'dark' : 'light']
          )}
          title="Последняя страница"
        >
          <ChevronsRight size={14} />
        </button>
      </div>

      {/* Right - Loading Indicator */}
      <div className="w-20 flex justify-end">
        {isFetching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-3 h-3 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-[10px] text-purple-400">Загрузка...</span>
          </motion.div>
        )}
      </div>
    </div>
  );
});
