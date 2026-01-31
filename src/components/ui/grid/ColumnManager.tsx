"use client";

import React, { memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, GripVertical, RotateCcw } from 'lucide-react';
import { useGridContext } from './GridContext';
import { Button } from '../button';
import { cn } from '@/lib/utils';

// ============================================================================
// Styles
// ============================================================================

const managerStyles = {
  container: {
    dark: 'bg-gray-900 border-gray-700',
    light: 'bg-white border-gray-200',
  },
  item: {
    dark: 'hover:bg-gray-800 border-gray-800',
    light: 'hover:bg-gray-50 border-gray-100',
  },
  itemActive: {
    dark: 'bg-gray-800',
    light: 'bg-gray-50',
  },
};

// ============================================================================
// Column Item
// ============================================================================

interface ColumnItemProps {
  name: string;
  label: string;
  visible: boolean;
  onToggle: () => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
  index: number;
  isDark: boolean;
  isDragging: boolean;
}

const ColumnItem = memo(function ColumnItem({
  name,
  label,
  visible,
  onToggle,
  onDragStart,
  onDragOver,
  onDrop,
  index,
  isDark,
  isDragging,
}: ColumnItemProps) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, index)}
      className={cn(
        'flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-move transition-colors border',
        managerStyles.item[isDark ? 'dark' : 'light'],
        isDragging && 'opacity-50'
      )}
    >
      <GripVertical size={12} className="text-gray-500 flex-shrink-0" />
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={cn(
          'p-1 rounded transition-colors',
          visible
            ? 'text-purple-400 hover:text-purple-300'
            : 'text-gray-500 hover:text-gray-400'
        )}
      >
        {visible ? <Eye size={14} /> : <EyeOff size={14} />}
      </button>
      
      <span
        className={cn(
          'text-xs truncate flex-grow',
          visible
            ? isDark ? 'text-gray-200' : 'text-gray-700'
            : isDark ? 'text-gray-500' : 'text-gray-400'
        )}
      >
        {label}
      </span>
    </div>
  );
});

// ============================================================================
// Main ColumnManager Component
// ============================================================================

export const ColumnManager = memo(function ColumnManager() {
  const ctx = useGridContext();
  const { isDark, schema, columnStates, showColumnManager, setShowColumnManager } = ctx;

  const [dragIndex, setDragIndex] = React.useState<number | null>(null);

  // Handle drag start
  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  }, []);

  // Handle drag over
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  // Handle drop
  const handleDrop = useCallback(
    (e: React.DragEvent, dropIndex: number) => {
      e.preventDefault();
      const dragIdx = parseInt(e.dataTransfer.getData('text/plain'), 10);
      
      if (dragIdx !== dropIndex) {
        ctx.reorderColumns(dragIdx, dropIndex);
      }
      
      setDragIndex(null);
    },
    [ctx]
  );

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    setDragIndex(null);
  }, []);

  // Sort column states by order
  const sortedStates = React.useMemo(() => {
    return [...columnStates].sort((a, b) => a.order - b.order);
  }, [columnStates]);

  // Get column label from schema
  const getLabel = useCallback(
    (name: string) => {
      const col = schema.columns.find((c) => c.name === name);
      return col?.label || name;
    },
    [schema.columns]
  );

  if (!showColumnManager) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -5, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -5, scale: 0.95 }}
        transition={{ duration: 0.15 }}
        className={cn(
          'absolute right-0 top-full mt-1 z-50 w-56 rounded-xl border shadow-xl overflow-hidden',
          managerStyles.container[isDark ? 'dark' : 'light']
        )}
        onDragEnd={handleDragEnd}
      >
        {/* Header */}
        <div
          className={cn(
            'px-3 py-2 border-b',
            isDark ? 'border-gray-800 bg-gray-800/50' : 'border-gray-100 bg-gray-50'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Колонки</span>
            <button
              onClick={() => ctx.resetColumns()}
              className={cn(
                'p-1 rounded text-gray-500 transition-colors',
                isDark ? 'hover:bg-gray-700 hover:text-gray-300' : 'hover:bg-gray-200 hover:text-gray-700'
              )}
              title="Сбросить"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>

        {/* Column List */}
        <div className="max-h-64 overflow-auto p-2 space-y-1">
          {sortedStates.map((state, index) => {
            const col = schema.columns.find((c) => c.name === state.name);
            if (!col || col.hideable === false) return null;

            return (
              <ColumnItem
                key={state.name}
                name={state.name}
                label={getLabel(state.name)}
                visible={state.visible}
                onToggle={() => ctx.toggleColumnVisibility(state.name)}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                index={index}
                isDark={isDark}
                isDragging={dragIndex === index}
              />
            );
          })}
        </div>

        {/* Footer */}
        <div
          className={cn(
            'px-3 py-2 border-t',
            isDark ? 'border-gray-800' : 'border-gray-100'
          )}
        >
          <div className="flex items-center justify-between text-[10px] text-gray-500">
            <span>Перетащите для изменения порядка</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
});
