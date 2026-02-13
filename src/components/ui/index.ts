/**
 * UI Components Index
 * 
 * Re-exports all UI components for easy importing.
 */

// Base shadcn/ui components
export { Button, buttonVariants } from './button';
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from './card';
export { Input } from './input';
export { Label } from './label';

// Custom enterprise components
export { Section } from './section';
export type { SectionProps } from './section';

export { MetricCard } from './metric-card';
export type { MetricCardProps } from './metric-card';

export { QuickActionCard } from './quick-action-card';
export type { QuickActionCardProps } from './quick-action-card';

export { LoadingSpinner } from './loading-spinner';
export type { LoadingSpinnerProps } from './loading-spinner';

export { EmptyState } from './empty-state';
export type { EmptyStateProps } from './empty-state';

// Grid components
export { Grid } from './grid/Grid';
export { EnterpriseGrid } from './grid/EnterpriseGrid';
export { GridToolbar } from './grid/GridToolbar';
export { GridHeader } from './grid/GridHeader';
export { GridBody } from './grid/GridBody';
export { GridPagination } from './grid/GridPagination';
export { FilterPanel } from './grid/FilterPanel';
export { ColumnManager } from './grid/ColumnManager';
export { RowActions } from './grid/RowActions';
export { GridProvider, useGridContext } from './grid/GridContext';
export { ExpandableRow, useExpandableRows } from './grid/ExpandableRow';

// Grid types (re-exported from types/grid.ts)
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

// Modal
export { 
  Modal, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  ConfirmModal,
  useFormModal,
  useModal,
  type ModalProps,
  type ConfirmModalProps,
} from './Modal';

// Tabs
export {
  Tabs,
  TabList,
  Tab,
  TabPanel,
  useTabs,
  type TabItem,
  type TabsProps,
} from './Tabs';

// Date Pickers
export { DatePicker } from './date-picker';
export type { DatePickerProps } from './date-picker';
export { DateRangePicker } from './date-range-picker';
export type { DateRangePickerProps, DateRange } from './date-range-picker';

// Dynamic Form Modal
export { DynamicFormModal } from './DynamicFormModal';
export type { DynamicFormModalProps } from './DynamicFormModal';

// Toast Notifications
export { toast, ToastContainer } from './toast';
export type { ToastVariant } from './toast';

// Form components
export * from './form';

// Permission-based button components
export {
  PermissionButton,
  AddButton,
  EditButton,
  DeleteButton,
  ViewButton,
  RowActions as PermissionRowActions,
  type PermissionButtonProps,
  type RowActionsProps,
} from './PermissionButton';
