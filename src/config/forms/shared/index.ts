/**
 * Shared utilities for form configs
 */

export * from './renderers';

// Re-export commonly used status configs
export {
  DEFAULT_STATUS_COLORS,
  ORDER_STATUS_COLORS,
  HISTORY_ORDER_STATUS_COLORS,
  createStatusRenderer,
  renderStatusBadge,
  renderOrderStatusBadge,
  renderHistoryOrderStatusBadge,
} from './renderers';

export type { StatusConfig } from './renderers';
