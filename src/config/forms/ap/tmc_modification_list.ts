/**
 * TmcModification List Configuration
 * 
 * @module ap
 * @form tmc_modification_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_modification_list.html
 * @generatedAt 2026-02-09T10:43:29.114Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcModification {
  modification_id: number;
  name?: string;
  factory_name?: string;
  producing?: string;
  code?: string;
  model_name?: string;
  option_set?: string;
  price?: string;
  state_name?: string;
  producing_name?: string;
  pcode?: string;
  saddoptions?: string;
  option_set_id?: number;
  model_id?: number;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcModificationListConfig: GridSchema<TmcModification> = {
  name: 'tmc_modification_list',
  queryPath: 'ap/tmc_modification_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'producing_name', 
      label: 'Producing Name' 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    },
    { 
      name: 'saddoptions', 
      label: 'Saddoptions' 
    }
  ],
  filters: [
    { 
      name: 'modification_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'factory_name', 
      type: 'text' 
    },
    { 
      name: 'option_set_id', 
      type: 'text',
      decorateWith: 'option_set' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'factory_name', 'code', 'model_name', 'pcode'],
  requiredFields: ['modification_id', 'name', 'factory_name', 'producing'],
  extraColumns: ['modification_id', 'factory_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.modification_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.modification_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.modification_id),
      },
      {
        id: 'change_producing',
        label: 'change_producing',
        permission: 'fi.change_producing',
        onClick: (row) => console.log('change_producing:', row.modification_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.modification_id),
      },
      {
        id: 'import_car',
        label: 'import_car',
        permission: 'fi.import_car',
        onClick: (row) => console.log('import_car:', row.modification_id),
      }
    ],
  },
};

export default tmcModificationListConfig;
