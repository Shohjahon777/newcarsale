/**
 * LizingClient List Configuration
 * 
 * @module ap
 * @form lizing_client_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\lizing_client_list.html
 * @generatedAt 2026-02-09T10:43:28.999Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface LizingClient {
  client_lizing_id: number;
  name?: string;
  inn?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
  email?: string;
  state?: string;
  region_id?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const lizingClientListConfig: GridSchema<LizingClient> = {
  name: 'lizing_client_list',
  queryPath: 'ap/lizing_client_list&table',
  columns: [
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'client_lizing_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'phone_number', 'inn'],
  requiredFields: ['client_lizing_id', 'name', 'inn'],
  extraColumns: ['client_lizing_id', 'email'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_lizing_id,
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
        id: 'deleteOne',
        label: 'deleteOne',
        permission: 'fi.deleteOne',
        onClick: (row) => console.log('deleteOne:', row.client_lizing_id),
      }
    ],
  },
};

export default lizingClientListConfig;
