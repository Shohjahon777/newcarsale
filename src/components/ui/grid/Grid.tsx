"use client";

import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  X, 
  RefreshCw, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical,
  Settings2,
  Download,
  Filter,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useQueryBuilder } from '@/hooks/useQueryBuilder';
import { useThemeStore } from '@/stores/theme';
import { LoadingSpinner } from '../loading-spinner';
import { EmptyState } from '../empty-state';
import { Button } from '../button';
import { cn } from '@/lib/utils';
import type { GridConfig, GridColumn } from './types';

export function Grid<T = any>({ config }: { config: GridConfig<T> }) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  
  const [selectedRows, setSelectedIds] = useState<Set<string | number>>(new Set());

  // Use the query builder hook
  const query = useQueryBuilder<T>(config.queryPath, {
    columns: config.columns.map(c => c.name).concat(config.extraColumns || []),
    searchFields: config.searchFields,
    defaultLimit: 20,
  });

  // Selection handlers
  const toggleRow = useCallback((id: string | number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    if (selectedRows.size === query.data.length) {
      setSelectedIds(new Set());
    } else {
      const allIds = query.data.map((row: any) => row.id || row.color_id || row.user_id);
      setSelectedIds(new Set(allIds));
    }
  }, [selectedRows.size, query.data]);

  // Render cell content
  const renderCell = (column: GridColumn<T>, row: T) => {
    if (column.render) return column.render(row);
    const value = (row as any)[column.name];
    if (column.asHtml) return <div dangerouslySetInnerHTML={{ __html: value }} />;
    return value;
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {/* Toolbar */}
      <div className={cn(
        "flex items-center justify-between p-4 rounded-xl border transition-all",
        isDark ? "bg-white/[0.03] backdrop-blur-xl border-white/[0.06] shadow-lg" : "bg-white/70 backdrop-blur-xl border-gray-200/60 shadow-sm"
      )}>
        <div className="flex items-center gap-4 flex-1">
          {/* Search */}
          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Поиск..."
              value={query.search}
              onChange={(e) => query.setSearch(e.target.value)}
              className={cn(
                "w-full pl-10 pr-10 py-2 rounded-lg text-xs transition-all outline-none border",
                isDark ? "bg-white/[0.04] border-white/[0.08] text-gray-200 focus:border-blue-500/50" : 
                         "bg-white/80 border-gray-200/80 text-gray-900 focus:border-blue-400"
              )}
            />
            {query.search && (
              <button 
                onClick={() => query.setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filters Button */}
          <Button variant="outline" size="sm" className="gap-2 h-9">
            <Filter size={14} />
            Фильтры
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => query.refresh()}>
            <RefreshCw size={16} className={query.isFetching ? "animate-spin" : ""} />
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9">
            <Download size={16} />
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9">
            <Settings2 size={16} />
          </Button>
        </div>
      </div>

      {/* Table Area */}
      <div className={cn(
        "flex-grow rounded-xl border overflow-hidden flex flex-col",
        isDark ? "bg-[#1e1e2d] border-gray-800 shadow-xl" : "bg-white border-gray-200 shadow-md"
      )}>
        <div className="overflow-auto flex-grow scrollbar-hide">
          <table className="w-full border-collapse text-left">
            <thead className={cn(
              "sticky top-0 z-10 border-b",
              isDark ? "bg-gray-900/80 backdrop-blur border-gray-800" : "bg-gray-50 border-gray-200"
            )}>
              <tr>
                <th className="w-12 p-4">
                  <input 
                    type="checkbox" 
                    checked={selectedRows.size === query.data.length && query.data.length > 0}
                    onChange={toggleAll}
                    className="rounded border-gray-700 text-blue-600 focus:ring-blue-500/20"
                  />
                </th>
                {config.columns.map((col) => (
                  <th 
                    key={col.name}
                    className={cn(
                      "p-4 text-[11px] font-bold uppercase tracking-wider text-gray-500 cursor-pointer hover:text-blue-500 transition-colors",
                      col.size && `w-${col.size}`
                    )}
                    onClick={() => query.toggleSort(col.name)}
                  >
                    <div className="flex items-center gap-2">
                      {col.label}
                      {query.sort.includes(col.name) && <ArrowUp size={12} />}
                      {query.sort.includes(`-${col.name}`) && <ArrowDown size={12} />}
                    </div>
                  </th>
                ))}
                {config.actions && <th className="w-20 p-4 text-right">Действия</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {query.isLoading ? (
                <tr>
                  <td colSpan={config.columns.length + 2} className="p-20">
                    <LoadingSpinner />
                  </td>
                </tr>
              ) : query.data.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 2}>
                    <EmptyState variant="no-results" />
                  </td>
                </tr>
              ) : (
                query.data.map((row: any, idx) => {
                  const id = row.id || row.color_id || row.user_id || idx;
                  return (
                    <motion.tr 
                      key={id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.02 }}
                      onDoubleClick={() => config.onDblClick?.(row)}
                      className={cn(
                        "group transition-colors",
                        selectedRows.has(id) ? (isDark ? "bg-blue-500/5" : "bg-blue-50") : 
                                              (isDark ? "hover:bg-gray-800/30" : "hover:bg-gray-50")
                      )}
                    >
                      <td className="p-4">
                        <input 
                          type="checkbox" 
                          checked={selectedRows.has(id)}
                          onChange={() => toggleRow(id)}
                          className="rounded border-gray-700 text-blue-600 focus:ring-blue-500/20"
                        />
                      </td>
                      {config.columns.map((col) => (
                        <td key={col.name} className="p-4 text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                          {renderCell(col, row)}
                        </td>
                      ))}
                      {config.actions && (
                        <td className="p-4 text-right">
                          <button className="p-2 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-white transition-all">
                            <MoreVertical size={16} />
                          </button>
                        </td>
                      )}
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={cn(
          "p-4 border-t flex items-center justify-between",
          isDark ? "border-gray-800 bg-gray-900/50" : "bg-gray-50 border-gray-200"
        )}>
          <div className="text-xs text-gray-500 font-medium">
            Показано {(query.page - 1) * query.limit + 1} - {Math.min(query.page * query.limit, query.count)} из {query.count} записей
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 mr-4">
              <span className="text-[11px] text-gray-500 uppercase font-bold">Строк:</span>
              <select 
                value={query.limit}
                onChange={(e) => query.setLimit(parseInt(e.target.value))}
                className="bg-transparent border-none text-xs font-bold text-blue-500 outline-none cursor-pointer"
              >
                {[10, 20, 50, 100].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8" 
              disabled={!query.hasPrevPage}
              onClick={query.prevPage}
            >
              <ChevronLeft size={14} />
            </Button>
            
            <div className="flex items-center gap-1 px-2">
              <span className="text-xs font-bold text-blue-500">{query.page}</span>
              <span className="text-xs text-gray-600">/</span>
              <span className="text-xs text-gray-600">{query.totalPages}</span>
            </div>

            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8" 
              disabled={!query.hasNextPage}
              onClick={query.nextPage}
            >
              <ChevronRight size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
