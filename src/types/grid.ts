/**
 * Enterprise Grid System - Type Definitions
 * 
 * Comprehensive TypeScript interfaces matching Biruni's bGrid capabilities
 * for building enterprise-grade data grids.
 */

import type { ReactNode, ComponentType } from 'react';

// ============================================================================
// Filter Clause Types (matches Biruni's EBNF syntax)
// ============================================================================

/** Comparison operators for single values */
export type OneOperator = '=' | '<>' | '<' | '<=' | '>' | '>=';

/** Text search operators */
export type TextOperator = 'like' | 'search';

/** Set operators for array values */
export type SetOperator = '=' | '<>';

/** All filter operators */
export type FilterOperator = OneOperator | TextOperator | SetOperator;

/** Simple predicate: [field, operator, value] */
export type SimplePredicate = [string, FilterOperator, unknown];

/** Set predicate: [field, operator, [values]] */
export type SetPredicate = [string, SetOperator, unknown[]];

/** NOT clause: ["not", filter] */
export type NotClause = ['not', FilterClause];

/** AND clause: ["and", [filter1, filter2, ...]] */
export type AndClause = ['and', FilterClause[]];

/** OR clause: ["or", [filter1, filter2, ...]] */
export type OrClause = ['or', FilterClause[]];

/** Complete filter clause type */
export type FilterClause = SimplePredicate | SetPredicate | NotClause | AndClause | OrClause;

// ============================================================================
// Column Definition Types
// ============================================================================

/** Column alignment options */
export type ColumnAlign = 'left' | 'center' | 'right';

/** Column format types */
export type ColumnFormat = 'text' | 'number' | 'amount' | 'date' | 'datetime' | 'boolean' | 'percent';

/** Column definition for the grid */
export interface ColumnDef<T = unknown> {
  /** Unique column identifier (field name) */
  name: string;
  
  /** Display label for column header */
  label: string;
  
  /** Column width in pixels (default: auto) */
  width?: number;
  
  /** Minimum column width for resize */
  minWidth?: number;
  
  /** Maximum column width for resize */
  maxWidth?: number;
  
  /** Whether column is sortable (default: true) */
  sortable?: boolean;
  
  /** Alternative field name for sorting */
  sortBy?: string;
  
  /** Whether column is filterable (default: true) */
  filterable?: boolean;
  
  /** Whether column is searchable via global search */
  searchable?: boolean;
  
  /** Whether column can be hidden (default: true) */
  hideable?: boolean;
  
  /** Whether column is hidden by default */
  hidden?: boolean;
  
  /** Whether column is frozen/pinned */
  pinned?: 'left' | 'right' | false;
  
  /** Text alignment */
  align?: ColumnAlign;
  
  /** Data format type */
  format?: ColumnFormat;
  
  /** Decimal places for number formatting */
  scale?: number;
  
  /** Whether cell contains HTML content */
  asHtml?: boolean | string;
  
  /** Custom cell renderer function */
  render?: (row: T, value: unknown) => ReactNode;
  
  /** Custom header renderer */
  headerRender?: () => ReactNode;
  
  /** Click handler for cell */
  onClick?: (row: T, value: unknown) => void;
  
  /** CSS class for cells */
  cellClassName?: string | ((row: T, value: unknown) => string);
  
  /** CSS class for header */
  headerClassName?: string;
  
  /** Whether this is a required field (included in API response) */
  required?: boolean;
  
  /** Extra/hidden field (fetched but not displayed by default) */
  extra?: boolean;
}

// ============================================================================
// Filter Definition Types
// ============================================================================

/** Filter input types */
export type FilterType = 
  | 'text' 
  | 'number' 
  | 'date' 
  | 'datetime' 
  | 'daterange'
  | 'select' 
  | 'multiselect' 
  | 'tree'
  | 'equal'
  | 'range';

/** Filter definition for configuring available filters */
export interface FilterDef {
  /** Field name to filter on */
  name: string;
  
  /** Display label (defaults to column label) */
  label?: string;
  
  /** Filter input type */
  type?: FilterType;
  
  /** Default operator for this filter */
  operator?: FilterOperator;
  
  /** Decorator field for display values (e.g., region_name for region_id) */
  decorateWith?: string;
  
  /** Whether this is an extra/hidden filter */
  extra?: boolean;
  
  /** Reference path for select/multiselect options */
  referPath?: string;
  
  /** Static options for select filters */
  options?: { value: unknown; label: string }[];
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Default value */
  defaultValue?: unknown;
}

/** Saved filter preset */
export interface FilterPreset {
  /** Unique identifier */
  id: string;
  
  /** Display name */
  name: string;
  
  /** Filter values */
  filters: Record<string, { operator: FilterOperator; value: unknown }>;
  
  /** Whether this preset is pinned (auto-applied on load) */
  pinned?: boolean;
  
  /** Order number */
  orderNo?: number;
}

// ============================================================================
// Action Definition Types
// ============================================================================

/** Action button variant */
export type ActionVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'ghost';

/** Single action definition */
export interface ActionDef<T = unknown> {
  /** Unique action identifier */
  id: string;
  
  /** Display label */
  label: string;
  
  /** Icon component */
  icon?: ComponentType<{ size?: number; className?: string }>;
  
  /** Button variant */
  variant?: ActionVariant;
  
  /** Permission key (e.g., 'fi.edit') */
  permission?: string;
  
  /** Handler function */
  onClick: (row: T) => void | Promise<void>;
  
  /** Condition to show action */
  show?: (row: T) => boolean;
  
  /** Condition to enable action */
  enabled?: (row: T) => boolean;
  
  /** Whether to show confirmation dialog */
  confirm?: boolean | string;
  
  /** Modal path for dialog actions */
  modal?: string;
  
  /** Keyboard shortcut */
  shortcut?: string;
}

/** Bulk action for multiple selected rows */
export interface BulkActionDef<T = unknown> {
  /** Unique action identifier */
  id: string;
  
  /** Display label */
  label: string;
  
  /** Icon component */
  icon?: ComponentType<{ size?: number; className?: string }>;
  
  /** Button variant */
  variant?: ActionVariant;
  
  /** Permission key */
  permission?: string;
  
  /** Handler function */
  onClick: (rows: T[]) => void | Promise<void>;
  
  /** Minimum selected rows required */
  minSelected?: number;
  
  /** Maximum selected rows allowed */
  maxSelected?: number;
  
  /** Whether to show confirmation dialog */
  confirm?: boolean | string;
}

/** Actions configuration */
export interface ActionsConfig<T = unknown> {
  /** Add new record action */
  add?: {
    label?: string;
    permission?: string;
    modal?: string;
    onClick?: () => void | Promise<void>;
  };
  
  /** Edit record action */
  edit?: {
    label?: string;
    permission?: string;
    modal?: string;
    onClick?: (row: T) => void | Promise<void>;
  };
  
  /** View record action */
  view?: {
    label?: string;
    permission?: string;
    modal?: string;
    onClick?: (row: T) => void;
  };
  
  /** Delete record action */
  delete?: {
    label?: string;
    permission?: string;
    confirm?: boolean | string;
    onClick?: (row: T) => void | Promise<void>;
  };
  
  /** Row-level actions */
  row?: ActionDef<T>[];
  
  /** Bulk actions for selected rows */
  bulk?: BulkActionDef<T>[];
  
  /** Additional toolbar actions */
  toolbar?: ActionDef<T>[];
}

// ============================================================================
// Toolbar Configuration
// ============================================================================

/** Toolbar configuration */
export interface ToolbarConfig {
  /** Show search input */
  search?: boolean;
  
  /** Show filter button */
  filters?: boolean;
  
  /** Show column manager button */
  columns?: boolean;
  
  /** Show export button */
  export?: boolean | ('excel' | 'csv' | 'pdf')[];
  
  /** Show refresh button */
  refresh?: boolean;
  
  /** Show fullscreen button */
  fullscreen?: boolean;
  
  /** Custom toolbar content (left side) */
  left?: ReactNode;
  
  /** Custom toolbar content (right side) */
  right?: ReactNode;
}

// ============================================================================
// Grid Schema (Main Configuration)
// ============================================================================

/** Selection mode */
export type SelectionMode = 'none' | 'single' | 'multi';

/** Row size/density */
export type RowSize = 'compact' | 'default' | 'comfortable';

/** Grid schema - complete configuration for a data grid */
export interface GridSchema<T = unknown> {
  /** Unique grid identifier */
  name: string;
  
  /** API query path */
  queryPath: string;
  
  /** Column definitions */
  columns: ColumnDef<T>[];
  
  /** Filter definitions */
  filters?: FilterDef[];
  
  /** Actions configuration */
  actions?: ActionsConfig<T>;
  
  /** Toolbar configuration */
  toolbar?: ToolbarConfig;
  
  // Data options
  /** Fields to include in global search */
  searchFields?: string[];
  
  /** Required fields (always fetched) */
  requiredFields?: string[];
  
  /** Extra columns (fetched but not displayed) */
  extraColumns?: string[];
  
  /** 
   * Explicit list of columns to send in API request.
   * If provided, this overrides the computed column list.
   * Use this when you need to send specific columns to the backend.
   */
  apiColumns?: string[];
  
  /** Additional query parameters */
  params?: Record<string, unknown>;
  
  /** Default sort order (prefix with - for descending) */
  defaultSort?: string[];
  
  /** Default page size */
  defaultLimit?: number;
  
  /** Static WHERE clause */
  where?: FilterClause;
  
  // Behavior options
  /** Row selection mode */
  selectable?: SelectionMode;
  
  /** Double-click action: 'edit', 'view', or custom handler */
  onDblClick?: 'edit' | 'view' | ((row: T) => void);
  
  /** Row click handler */
  onRowClick?: (row: T) => void;
  
  /** Selection change handler */
  onSelectionChange?: (rows: T[]) => void;
  
  /** Whether to use sticky header */
  sticky?: boolean;
  
  /** Row size/density */
  rowSize?: RowSize;
  
  /** Whether rows are expandable */
  expandable?: boolean;
  
  /** Row expansion renderer */
  expandRenderer?: (row: T) => ReactNode;
  
  /** Row class name function */
  rowClassName?: (row: T) => string;
  
  /** Get unique row ID */
  getRowId?: (row: T) => string | number;
  
  // Feature flags
  /** Enable column resizing */
  resizable?: boolean;
  
  /** Enable column reordering */
  reorderable?: boolean;
  
  /** Enable row virtualization */
  virtualized?: boolean;
  
  /** Enable keyboard navigation */
  keyboardNavigation?: boolean;
  
  /** Persist grid state to localStorage */
  persistState?: boolean;
}

// ============================================================================
// Grid State Types
// ============================================================================

/** Column state (visibility, order, width) */
export interface ColumnState {
  name: string;
  visible: boolean;
  width?: number;
  order: number;
}

/** Grid state for persistence */
export interface GridState {
  /** Column states */
  columns: ColumnState[];
  
  /** Saved filter presets */
  filterPresets: FilterPreset[];
  
  /** Active filter preset ID */
  activePresetId?: string;
  
  /** Current page size */
  pageSize: number;
  
  /** Current sort order */
  sort: string[];
  
  /** Whether using AG Grid mode */
  agMode?: boolean;
}

// ============================================================================
// Selection State Types
// ============================================================================

/** Selection API matching legacy bGrid */
export interface SelectionState<T = unknown> {
  /** Whether any rows are selected */
  has: boolean;
  
  /** Number of selected rows */
  size: number;
  
  /** Get selected row objects */
  rows: () => T[];
  
  /** Get selected row IDs */
  ids: () => (string | number)[];
  
  /** Check if a specific row is selected */
  isSelected: (id: string | number) => boolean;
  
  /** Select a row */
  select: (id: string | number) => void;
  
  /** Deselect a row */
  deselect: (id: string | number) => void;
  
  /** Toggle row selection */
  toggle: (id: string | number) => void;
  
  /** Select all rows */
  selectAll: () => void;
  
  /** Deselect all rows */
  deselectAll: () => void;
  
  /** Toggle all rows */
  toggleAll: () => void;
}

// ============================================================================
// Query Response Types
// ============================================================================

/** Query response from the backend */
export interface QueryResponse<T = unknown> {
  /** Column names */
  column: string[];
  
  /** Data rows (array of arrays or array of objects) */
  data: T[];
  
  /** Total record count */
  count: number;
  
  /** Current offset */
  offset: number;
  
  /** Page size */
  limit: number;
  
  /** Metadata about fields */
  meta?: Record<string, FieldMeta>;
}

/** Field metadata from backend */
export interface FieldMeta {
  name: string;
  label?: string;
  type?: string;
  required?: boolean;
  readonly?: boolean;
  options?: { value: unknown; label: string }[];
}

// ============================================================================
// Grid Context Types
// ============================================================================

/** Grid context for child components */
export interface GridContextValue<T = unknown> {
  /** Grid schema */
  schema: GridSchema<T>;
  
  /** Current data */
  data: T[];
  
  /** Loading state */
  isLoading: boolean;
  
  /** Error state */
  error: Error | null;
  
  /** Selection state */
  selection: SelectionState<T>;
  
  /** Column states */
  columnStates: ColumnState[];
  
  /** Update column state */
  setColumnStates: (states: ColumnState[]) => void;
  
  /** Current sort */
  sort: string[];
  
  /** Set sort */
  setSort: (sort: string[]) => void;
  
  /** Toggle column sort */
  toggleSort: (column: string) => void;
  
  /** Current page */
  page: number;
  
  /** Set page */
  setPage: (page: number) => void;
  
  /** Page size */
  limit: number;
  
  /** Set page size */
  setLimit: (limit: number) => void;
  
  /** Total count */
  count: number;
  
  /** Search value */
  search: string;
  
  /** Set search */
  setSearch: (search: string) => void;
  
  /** Current filters */
  filters: FilterClause[];
  
  /** Set filters */
  setFilters: (filters: FilterClause[]) => void;
  
  /** Add filter */
  addFilter: (name: string, operator: FilterOperator, value: unknown) => void;
  
  /** Remove filter */
  removeFilter: (name: string) => void;
  
  /** Clear all filters */
  clearFilters: () => void;
  
  /** Refresh data */
  refresh: () => void;
  
  /** Export to file */
  exportData: (format: 'excel' | 'csv') => Promise<void>;
  
  /** Theme mode */
  isDark: boolean;
}

// ============================================================================
// Form Interface Types (fi pattern from Biruni)
// ============================================================================

/** Form interface actions */
export interface FormInterface<T = unknown> {
  /** Add action */
  add?: {
    title: string;
    onClick: (data?: Partial<T>) => Promise<T>;
  };
  
  /** Edit action */
  edit?: {
    title: string;
    onClick: (data: T) => Promise<T>;
  };
  
  /** Delete action */
  delete?: {
    title: string;
    onClick: (ids: { [key: string]: unknown }) => Promise<void>;
  };
  
  /** View action */
  view?: {
    title: string;
    onClick: (row: T) => void;
  };
}

// ============================================================================
// Export for backward compatibility
// ============================================================================

/** Legacy GridConfig type alias */
export type GridConfig<T = unknown> = GridSchema<T>;

/** Legacy GridColumn type alias */
export type GridColumn<T = unknown> = ColumnDef<T>;

/** Legacy GridFilter type alias */
export type GridFilter = FilterDef;

/** Legacy GridAction type alias */
export type GridAction<T = unknown> = ActionDef<T>;
