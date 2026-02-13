/**
 * Enterprise Grid System
 * 
 * A professional, compact, enterprise-grade data grid system
 * that replicates the Biruni bGrid functionality with modern React patterns.
 */

// Main Components
export { EnterpriseGrid } from './EnterpriseGrid';
export type { EnterpriseGridProps } from './EnterpriseGrid';

// Sub-components
export { GridToolbar } from './GridToolbar';
export { GridHeader } from './GridHeader';
export { GridBody } from './GridBody';
export { GridPagination } from './GridPagination';
export { FilterPanel } from './FilterPanel';
export { ColumnManager } from './ColumnManager';
export { ColumnSettingsModal } from './ColumnSettingsModal';
export { RowActions } from './RowActions';
export { ExpandableRow, useExpandableRows } from './ExpandableRow';

// Context
export { GridProvider, useGridContext } from './GridContext';
export type { GridContextValue } from './GridContext';

// Legacy Grid (for backward compatibility)
export { Grid } from './Grid';

// Re-export types
export type {
  GridSchema,
  GridConfig,
  GridColumn,
  GridFilter,
  GridAction,
  ColumnDef,
  FilterDef,
  ActionDef,
  BulkActionDef,
  ActionsConfig,
  ToolbarConfig,
  ColumnState,
  GridState,
  FilterPreset,
  SelectionState,
  SelectionMode,
  RowSize,
} from '@/types';
