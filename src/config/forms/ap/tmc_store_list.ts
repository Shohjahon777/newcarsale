/**
 * TmcStore List Configuration
 * 
 * @module ap
 * @form tmc_store_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_store_list.html
 * @generatedAt 2026-02-09T10:43:29.162Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcStore {
  id: number;
  name?: string;
  code?: string;
  filial_id?: number;
  state?: string;
  state_name?: string;
  is_used_allocation?: string;
  is_used_allocation_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcStoreListConfig: GridSchema<TmcStore> = {
  name: 'tmc_store_list',
  queryPath: 'ap/tmc_store_list&table',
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
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'is_used_allocation_name', 
      label: 'Is Used Allocation Name' 
    }
  ],
  filters: [
    { 
      name: 'id', 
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
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'is_used_allocation', 
      type: 'text',
      decorateWith: 'is_used_allocation_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['id', 'name', 'code', 'filial_id', 'state', 'state_name', 'is_used_allocation', 'is_used_allocation_name'],
  extraColumns: ['id', 'filial_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};

export default tmcStoreListConfig;
