/**
 * UserWarehouse List Configuration
 * 
 * @module ap
 * @form user_warehouse_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\user_warehouse_list.html
 * @generatedAt 2026-02-09T10:43:29.176Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface UserWarehouse {
  warehouse_id: number;
  name?: string;
  code?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const userWarehouseListConfig: GridSchema<UserWarehouse> = {
  name: 'user_warehouse_list',
  queryPath: 'ap/user_warehouse_list&table',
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
    }
  ],
  filters: [
    { 
      name: 'warehouse_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['warehouse_id', 'name'],
  extraColumns: ['code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.warehouse_id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.warehouse_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.warehouse_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.warehouse_id),
      }
    ],
  },
};

export default userWarehouseListConfig;
