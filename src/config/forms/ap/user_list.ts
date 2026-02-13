/**
 * User List Configuration
 * 
 * @module ap
 * @form user_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\user_list.html
 * @generatedAt 2026-02-09T10:43:29.170Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface User {
  user_id: number;
  name?: string;
  login?: string;
  role_names?: string;
  manager_name?: string;
  state_name?: string;
  role_ids?: string;
  manager_id?: number;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const userListConfig: GridSchema<User> = {
  name: 'user_list',
  queryPath: 'ap/user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Role Names' 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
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
        id: 'bind_dealers',
        label: 'bind_dealers',
        permission: 'fi.bind_dealers',
        onClick: (row) => console.log('bind_dealers:', row.user_id),
      },
      {
        id: 'bind_tmc_dealers',
        label: 'bind_tmc_dealers',
        permission: 'fi.bind_tmc_dealers',
        onClick: (row) => console.log('bind_tmc_dealers:', row.user_id),
      },
      {
        id: 'bind_models',
        label: 'bind_models',
        permission: 'fi.bind_models',
        onClick: (row) => console.log('bind_models:', row.user_id),
      },
      {
        id: 'bind_parts',
        label: 'bind_parts',
        permission: 'fi.bind_parts',
        onClick: (row) => console.log('bind_parts:', row.user_id),
      },
      {
        id: 'bind_warehouses',
        label: 'bind_warehouses',
        permission: 'fi.bind_warehouses',
        onClick: (row) => console.log('bind_warehouses:', row.user_id),
      }
    ],
  },
};

export default userListConfig;
