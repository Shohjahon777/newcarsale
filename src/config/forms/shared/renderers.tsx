/**
 * Shared Renderers for Grid Columns
 * 
 * Common cell renderers used across multiple form configs.
 * 
 * IMPORTANT: Status meanings vary by context!
 * - 'A' = Active (in dealer_list) but Archived (in order_list)
 * - 'C' = Completed (in order_list) but Cancelled (in order_history)
 * 
 * Use createStatusRenderer() with form-specific config instead of renderStatusBadge()
 * when status meanings differ from the default.
 */

import React from 'react';

// ============================================================================
// Status Configuration Type
// ============================================================================

export interface StatusConfig {
  [code: string]: {
    label: string;
    bg: string;
    text: string;
  };
}

// ============================================================================
// Default Status Colors (use when 'A' = Active)
// ============================================================================

export const DEFAULT_STATUS_COLORS: StatusConfig = {
  'A': { bg: 'bg-green-500/10', text: 'text-green-400', label: 'Активен' },
  'D': { bg: 'bg-gray-500/10', text: 'text-gray-400', label: 'Удален' },
  'B': { bg: 'bg-yellow-500/10', text: 'text-yellow-400', label: 'Заблокирован' },
  'N': { bg: 'bg-blue-500/10', text: 'text-blue-400', label: 'Новый' },
  'P': { bg: 'bg-purple-500/10', text: 'text-purple-400', label: 'В ожидании' },
  'C': { bg: 'bg-cyan-500/10', text: 'text-cyan-400', label: 'Завершен' },
};

// ============================================================================
// Order Status Colors (use when 'A' = Archived)
// ============================================================================

export const ORDER_STATUS_COLORS: StatusConfig = {
  'D': { bg: 'bg-gray-500/10', text: 'text-gray-400', label: 'Черновик' },
  'N': { bg: 'bg-blue-500/10', text: 'text-blue-400', label: 'Новый' },
  'Q': { bg: 'bg-cyan-500/10', text: 'text-cyan-400', label: 'В очереди' },
  'P': { bg: 'bg-purple-500/10', text: 'text-purple-400', label: 'Запланирован' },
  'W': { bg: 'bg-yellow-500/10', text: 'text-yellow-400', label: 'Ожидание' },
  'B': { bg: 'bg-orange-500/10', text: 'text-orange-400', label: 'Привязка' },
  'C': { bg: 'bg-green-500/10', text: 'text-green-400', label: 'Завершен' },
  'A': { bg: 'bg-slate-500/10', text: 'text-slate-400', label: 'Архив' }, // NOT Active!
  'R': { bg: 'bg-indigo-500/10', text: 'text-indigo-400', label: 'Резерв' },
};

// ============================================================================
// History Order Status Colors (C = Cancelled, not Completed!)
// ============================================================================

export const HISTORY_ORDER_STATUS_COLORS: StatusConfig = {
  'A': { bg: 'bg-slate-500/10', text: 'text-slate-400', label: 'Архив' },
  'C': { bg: 'bg-red-500/10', text: 'text-red-400', label: 'Отменен' }, // NOT Completed!
};

// ============================================================================
// Status Renderer Factory
// ============================================================================

/**
 * Creates a status badge renderer with custom configuration.
 * 
 * Usage in GridSchema:
 * ```ts
 * columns: [
 *   {
 *     name: 'state_name',
 *     render: createStatusRenderer(ORDER_STATUS_COLORS, 'state'),
 *   }
 * ]
 * ```
 */
export function createStatusRenderer(
  statusConfig: StatusConfig,
  stateField: string = 'state'
) {
  return (row: unknown, value: unknown) => {
    const record = row as Record<string, unknown>;
    const status = String(record[stateField] || value || '');
    const config = statusConfig[status] || { 
      bg: 'bg-gray-500/10', 
      text: 'text-gray-400', 
      label: status 
    };

    return (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };
}

/**
 * Default status badge renderer (A = Active)
 * 
 * @deprecated Use createStatusRenderer() with explicit config for clarity
 */
export function renderStatusBadge(row: unknown, value: unknown) {
  return createStatusRenderer(DEFAULT_STATUS_COLORS)(row, value);
}

/**
 * Order status badge renderer (A = Archived)
 */
export function renderOrderStatusBadge(row: unknown, value: unknown) {
  return createStatusRenderer(ORDER_STATUS_COLORS, 'state')(row, value);
}

/**
 * History order status badge renderer (C = Cancelled)
 */
export function renderHistoryOrderStatusBadge(row: unknown, value: unknown) {
  return createStatusRenderer(HISTORY_ORDER_STATUS_COLORS, 'state')(row, value);
}

/**
 * Renders a color swatch with hex code
 * Supports both hex_code and hex_value field names for API compatibility
 */
export function renderColorSwatch(
  row: { hex_code?: string; hex_value?: string },
  value?: unknown
) {
  const hexCode = row.hex_value ?? row.hex_code ?? (value as string);
  if (!hexCode) return null;
  
  return (
    <div className="flex items-center gap-2">
      <div 
        className="w-4 h-4 rounded border border-gray-600" 
        style={{ backgroundColor: hexCode }} 
      />
      <span>{hexCode}</span>
    </div>
  );
}

/**
 * Renders a boolean as Yes/No badge
 */
export function renderBoolean(row: unknown, value: unknown) {
  const isTrue = value === true || value === 'Y' || value === 1 || value === '1';
  
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${
      isTrue ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'
    }`}>
      {isTrue ? 'Да' : 'Нет'}
    </span>
  );
}

/**
 * Renders a percentage with progress bar
 */
export function renderPercentage(row: unknown, value: unknown) {
  const percent = Number(value) || 0;
  
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div 
          className="h-full bg-purple-500 rounded-full transition-all"
          style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
        />
      </div>
      <span className="text-xs text-gray-400">{percent}%</span>
    </div>
  );
}

/**
 * Renders a rating with stars
 */
export function renderRating(row: unknown, value: unknown) {
  const rating = Number(value) || 0;
  const maxRating = 5;
  
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxRating }).map((_, i) => (
        <svg
          key={i}
          className={`w-3 h-3 ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}
