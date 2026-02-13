/**
 * Filial List Configuration
 * 
 * @module ap
 * @form filial_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\filial_list.html
 * @generatedAt 2026-02-09T10:43:28.982Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Filial {
  filial_id: number;
  name?: string;
  state_name?: string;
  pcode?: string;
  note?: string;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const filialListConfig: GridSchema<Filial> = {
  name: 'filial_list',
  queryPath: 'ap/filial_list&table',
  columns: [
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
      name: 'pcode', 
      label: 'Pcode' 
    }
  ],
  filters: [
    { 
      name: 'filial_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['filial_id', 'name'],
  extraColumns: ['filial_id', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.filial_id,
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
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.filial_id),
      }
    ],
  },
};

export default filialListConfig;
