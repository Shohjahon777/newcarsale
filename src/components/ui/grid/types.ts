import React from 'react';

export interface GridColumn<T = any> {
  name: string;
  label: string;
  size?: number;
  sortable?: boolean;
  filterable?: boolean;
  asHtml?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface GridFilter {
  name: string;
  label?: string;
  type?: 'text' | 'number' | 'date' | 'select';
  decorateWith?: string;
}

export interface GridAction<T = any> {
  label: string;
  icon?: React.ComponentType<any>;
  onClick: (row: T) => void;
  show?: (row: T) => boolean;
  variant?: 'default' | 'danger' | 'success' | 'warning';
}

export interface GridConfig<T = any> {
  name: string;
  queryPath: string;
  columns: GridColumn<T>[];
  filters?: GridFilter[];
  actions?: GridAction<T>[];
  searchFields?: string[];
  requiredFields?: string[];
  extraColumns?: string[];
  onDblClick?: (row: T) => void;
  onCheck?: (rows: T[]) => void;
}
