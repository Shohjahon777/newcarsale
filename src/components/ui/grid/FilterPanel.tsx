"use client";

import React, { memo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Save,
  Trash2,
  Pin,
  PinOff,
  RotateCcw,
  ChevronDown,
} from 'lucide-react';
import { useGridContext } from './GridContext';
import { Button } from '../button';
import { cn } from '@/lib/utils';
import type { FilterDef, FilterOperator } from '@/types';

// ============================================================================
// Styles
// ============================================================================

const panelStyles = {
  container: {
    dark: 'bg-gray-900/95 backdrop-blur-2xl border-white/[0.08]',
    light: 'bg-white/95 backdrop-blur-2xl border-gray-200/80',
  },
  input: {
    dark: 'bg-white/[0.04] border-white/[0.08] text-gray-200 placeholder-gray-500 focus:border-blue-500/50',
    light: 'bg-white/80 border-gray-200/80 text-gray-900 placeholder-gray-400 focus:border-blue-400',
  },
  preset: {
    dark: 'bg-white/[0.03] border-white/[0.06] hover:border-blue-500/30',
    light: 'bg-gray-50/80 border-gray-200/60 hover:border-blue-400/50',
  },
  presetActive: {
    dark: 'bg-blue-500/10 border-blue-500/30',
    light: 'bg-blue-50 border-blue-400/50',
  },
};

// ============================================================================
// Filter Input Components
// ============================================================================

interface FilterInputProps {
  filter: FilterDef;
  value: unknown;
  onChange: (value: unknown) => void;
  isDark: boolean;
}

const TextFilterInput = memo(function TextFilterInput({
  filter,
  value,
  onChange,
  isDark,
}: FilterInputProps) {
  return (
    <input
      type="text"
      placeholder={filter.placeholder || `Поиск по ${filter.label || filter.name}...`}
      value={String(value || '')}
      onChange={(e) => onChange(e.target.value || null)}
      className={cn(
        'w-full px-3 py-2 text-xs rounded-lg border outline-none transition-colors',
        panelStyles.input[isDark ? 'dark' : 'light']
      )}
    />
  );
});

const NumberFilterInput = memo(function NumberFilterInput({
  filter,
  value,
  onChange,
  isDark,
}: FilterInputProps) {
  const [from, to] = Array.isArray(value) ? value : [value, null];

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        placeholder="От"
        value={from || ''}
        onChange={(e) => {
          const v = e.target.value ? Number(e.target.value) : null;
          onChange([v, to]);
        }}
        className={cn(
          'flex-1 px-3 py-2 text-xs rounded-lg border outline-none transition-colors',
          panelStyles.input[isDark ? 'dark' : 'light']
        )}
      />
      <span className="text-gray-500 text-xs">—</span>
      <input
        type="number"
        placeholder="До"
        value={to || ''}
        onChange={(e) => {
          const v = e.target.value ? Number(e.target.value) : null;
          onChange([from, v]);
        }}
        className={cn(
          'flex-1 px-3 py-2 text-xs rounded-lg border outline-none transition-colors',
          panelStyles.input[isDark ? 'dark' : 'light']
        )}
      />
    </div>
  );
});

const DateFilterInput = memo(function DateFilterInput({
  filter,
  value,
  onChange,
  isDark,
}: FilterInputProps) {
  return (
    <input
      type="date"
      value={String(value || '')}
      onChange={(e) => onChange(e.target.value || null)}
      className={cn(
        'w-full px-3 py-2 text-xs rounded-lg border outline-none transition-colors',
        panelStyles.input[isDark ? 'dark' : 'light']
      )}
    />
  );
});

const DateRangeFilterInput = memo(function DateRangeFilterInput({
  filter,
  value,
  onChange,
  isDark,
}: FilterInputProps) {
  const [from, to] = Array.isArray(value) ? value : [value, null];

  return (
    <div className="flex items-center gap-2">
      <input
        type="date"
        placeholder="От"
        value={from || ''}
        onChange={(e) => onChange([e.target.value || null, to])}
        className={cn(
          'flex-1 px-3 py-2 text-xs rounded-lg border outline-none transition-colors',
          panelStyles.input[isDark ? 'dark' : 'light']
        )}
      />
      <span className="text-gray-500 text-xs">—</span>
      <input
        type="date"
        placeholder="До"
        value={to || ''}
        onChange={(e) => onChange([from, e.target.value || null])}
        className={cn(
          'flex-1 px-3 py-2 text-xs rounded-lg border outline-none transition-colors',
          panelStyles.input[isDark ? 'dark' : 'light']
        )}
      />
    </div>
  );
});

const SelectFilterInput = memo(function SelectFilterInput({
  filter,
  value,
  onChange,
  isDark,
}: FilterInputProps) {
  const options = filter.options || [];

  return (
    <select
      value={String(value || '')}
      onChange={(e) => onChange(e.target.value || null)}
      className={cn(
        'w-full px-3 py-2 text-xs rounded-lg border outline-none transition-colors cursor-pointer',
        panelStyles.input[isDark ? 'dark' : 'light']
      )}
    >
      <option value="">Все</option>
      {options.map((opt) => (
        <option key={String(opt.value)} value={String(opt.value)}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});

// ============================================================================
// Filter Field Component
// ============================================================================

interface FilterFieldProps {
  filter: FilterDef;
  value: unknown;
  onChange: (value: unknown) => void;
  isDark: boolean;
}

const FilterField = memo(function FilterField({
  filter,
  value,
  onChange,
  isDark,
}: FilterFieldProps) {
  const type = filter.type || 'text';

  return (
    <div className="space-y-1.5">
      <label
        className={cn(
          'block text-[10px] font-semibold uppercase tracking-wider',
          isDark ? 'text-gray-400' : 'text-gray-500'
        )}
      >
        {filter.label || filter.name}
      </label>

      {type === 'text' && (
        <TextFilterInput filter={filter} value={value} onChange={onChange} isDark={isDark} />
      )}
      {type === 'number' && (
        <NumberFilterInput filter={filter} value={value} onChange={onChange} isDark={isDark} />
      )}
      {type === 'date' && (
        <DateFilterInput filter={filter} value={value} onChange={onChange} isDark={isDark} />
      )}
      {type === 'daterange' && (
        <DateRangeFilterInput filter={filter} value={value} onChange={onChange} isDark={isDark} />
      )}
      {(type === 'select' || type === 'multiselect') && (
        <SelectFilterInput filter={filter} value={value} onChange={onChange} isDark={isDark} />
      )}
    </div>
  );
});

// ============================================================================
// Save Preset Modal
// ============================================================================

interface SavePresetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  isDark: boolean;
}

const SavePresetModal = memo(function SavePresetModal({
  isOpen,
  onClose,
  onSave,
  isDark,
}: SavePresetModalProps) {
  const [name, setName] = useState('');

  const handleSave = useCallback(() => {
    if (name.trim()) {
      onSave(name.trim());
      setName('');
      onClose();
    }
  }, [name, onSave, onClose]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          'w-64 p-4 rounded-xl border shadow-xl',
          panelStyles.container[isDark ? 'dark' : 'light']
        )}
      >
        <h3 className="text-sm font-semibold mb-3">Сохранить фильтр</h3>
        <input
          type="text"
          placeholder="Название фильтра..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          className={cn(
            'w-full px-3 py-2 text-xs rounded-lg border outline-none mb-3',
            panelStyles.input[isDark ? 'dark' : 'light']
          )}
          autoFocus
        />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onClose} className="flex-1">
            Отмена
          </Button>
          <Button size="sm" onClick={handleSave} className="flex-1">
            Сохранить
          </Button>
        </div>
      </motion.div>
    </div>
  );
});

// ============================================================================
// Main FilterPanel Component
// ============================================================================

export const FilterPanel = memo(function FilterPanel() {
  const ctx = useGridContext();
  const { isDark, schema, showFilters, setShowFilters } = ctx;

  const [filterValues, setFilterValues] = useState<Record<string, unknown>>({});
  const [showSaveModal, setShowSaveModal] = useState(false);

  const filters = schema.filters || [];

  // Update filter value
  const handleFilterChange = useCallback((name: string, value: unknown) => {
    setFilterValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  // Apply filters
  const applyFilters = useCallback(() => {
    ctx.clearFilters();
    
    Object.entries(filterValues).forEach(([name, value]) => {
      if (value === null || value === undefined || value === '') return;
      
      const filter = filters.find((f) => f.name === name);
      if (!filter) return;
      
      const operator = filter.operator || (filter.type === 'text' ? 'search' : '=');
      
      if (filter.type === 'number' || filter.type === 'daterange') {
        const [from, to] = value as [unknown, unknown];
        if (from !== null && from !== undefined && from !== '') {
          ctx.addFilter(name, '>=', from);
        }
        if (to !== null && to !== undefined && to !== '') {
          ctx.addFilter(name, '<=', to);
        }
      } else if (filter.type === 'text') {
        ctx.addFilter(name, 'search', `%${value}%`);
      } else {
        ctx.addFilter(name, operator as FilterOperator, value);
      }
    });
  }, [filterValues, filters, ctx]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setFilterValues({});
    ctx.clearFilters();
  }, [ctx]);

  // Save filter preset
  const savePreset = useCallback((name: string) => {
    const presetFilters: Record<string, { operator: string; value: unknown }> = {};
    
    Object.entries(filterValues).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        const filter = filters.find((f) => f.name === key);
        presetFilters[key] = {
          operator: filter?.operator || '=',
          value,
        };
      }
    });
    
    ctx.saveFilterPreset(name, presetFilters);
  }, [filterValues, filters, ctx]);

  // Load filter preset
  const loadPreset = useCallback((presetId: string) => {
    ctx.loadFilterPreset(presetId);
    
    // Get the loaded preset which should now be activePreset
    // The values will be populated on next render when activePreset updates
  }, [ctx]);
  
  // Sync filter values with active preset
  React.useEffect(() => {
    if (ctx.activePreset?.filters) {
      const newValues: Record<string, unknown> = {};
      Object.entries(ctx.activePreset.filters).forEach(([key, filterData]) => {
        if (typeof filterData === 'object' && filterData !== null && 'value' in filterData) {
          newValues[key] = (filterData as { value: unknown }).value;
        } else {
          newValues[key] = filterData;
        }
      });
      setFilterValues(newValues);
    }
  }, [ctx.activePreset]);

  if (filters.length === 0) return null;

  return (
    <AnimatePresence>
      {showFilters && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 280, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'flex-shrink-0 border-l overflow-hidden relative',
            panelStyles.container[isDark ? 'dark' : 'light']
          )}
        >
          <div className="w-[280px] h-full flex flex-col">
            {/* Header */}
            <div
              className={cn(
                'flex items-center justify-between px-4 py-3 border-b',
                isDark ? 'border-gray-800' : 'border-gray-200'
              )}
            >
              <h3 className="text-sm font-semibold">Фильтры</h3>
              <button
                onClick={() => setShowFilters(false)}
                className={cn(
                  'p-1 rounded transition-colors',
                  isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                )}
              >
                <X size={16} />
              </button>
            </div>

            {/* Filter Presets */}
            {ctx.filterPresets.length > 0 && (
              <div
                className={cn(
                  'px-4 py-3 border-b',
                  isDark ? 'border-gray-800' : 'border-gray-200'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    Сохранённые фильтры
                  </span>
                </div>
                <div className="space-y-1.5">
                  {ctx.filterPresets.map((preset) => (
                    <div
                      key={preset.id}
                      onClick={() => loadPreset(preset.id)}
                      className={cn(
                        'flex items-center justify-between px-3 py-2 rounded-lg border cursor-pointer transition-colors',
                        ctx.activePreset?.id === preset.id
                          ? panelStyles.presetActive[isDark ? 'dark' : 'light']
                          : panelStyles.preset[isDark ? 'dark' : 'light']
                      )}
                    >
                      <span className="text-xs font-medium truncate">{preset.name}</span>
                      <div className="flex items-center gap-1">
                        {preset.pinned && (
                          <Pin size={10} className="text-blue-400" />
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            ctx.deleteFilterPreset(preset.id);
                          }}
                          className="p-0.5 text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Filter Fields */}
            <div className="flex-grow overflow-auto p-4 space-y-4">
              {filters
                .filter((f) => !f.extra)
                .map((filter) => (
                  <FilterField
                    key={filter.name}
                    filter={filter}
                    value={filterValues[filter.name]}
                    onChange={(value) => handleFilterChange(filter.name, value)}
                    isDark={isDark}
                  />
                ))}

              {/* Extra Filters (Collapsible) */}
              {filters.some((f) => f.extra) && (
                <details className="group">
                  <summary className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-500 hover:text-gray-300">
                    <ChevronDown
                      size={12}
                      className="transition-transform group-open:rotate-180"
                    />
                    Дополнительные фильтры
                  </summary>
                  <div className="mt-3 space-y-4">
                    {filters
                      .filter((f) => f.extra)
                      .map((filter) => (
                        <FilterField
                          key={filter.name}
                          filter={filter}
                          value={filterValues[filter.name]}
                          onChange={(value) => handleFilterChange(filter.name, value)}
                          isDark={isDark}
                        />
                      ))}
                  </div>
                </details>
              )}
            </div>

            {/* Actions */}
            <div
              className={cn(
                'flex items-center gap-2 px-4 py-3 border-t',
                isDark ? 'border-gray-800' : 'border-gray-200'
              )}
            >
              <Button
                variant="default"
                size="sm"
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={applyFilters}
              >
                Применить
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSaveModal(true)}
                title="Сохранить фильтр"
              >
                <Save size={14} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                title="Сбросить"
              >
                <RotateCcw size={14} />
              </Button>
            </div>
          </div>

          {/* Save Modal */}
          <SavePresetModal
            isOpen={showSaveModal}
            onClose={() => setShowSaveModal(false)}
            onSave={savePreset}
            isDark={isDark}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
});
