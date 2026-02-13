/**
 * User List Configuration
 * 
 * @module core
 * @form md/user_list
 * @pageType list
 * @manual true - Contains custom logic
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface User {
  user_id: number;
  name: string;
  login: string;
  role_ids?: number[];
  role_names?: string;
  manager_id?: number;
  manager_name?: string;
  state: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const userListConfig: GridSchema<User> = {
  name: 'user_list',
  queryPath: 'core/md/user$list',
  columns: [
    { 
      name: 'name', 
      label: 'ФИО', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Логин', 
      width: 120, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Роли', 
      width: 200,
      searchable: true,
    },
    { 
      name: 'manager_name', 
      label: 'Руководитель', 
      width: 150,
      searchable: true,
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
  ],
  filters: [
    { name: 'user_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'login', type: 'text' },
    { name: 'role_ids', type: 'multiselect', decorateWith: 'role_names' },
    { name: 'manager_id', type: 'select', decorateWith: 'manager_name' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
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
        id: 'bind_forms',
        label: 'Привязать формы',
        permission: 'fi.bind_forms',
        onClick: (row) => console.log('Bind forms to user:', row.user_id),
      },
      {
        id: 'tokens',
        label: 'Токены',
        permission: 'fi.tokens',
        onClick: (row) => console.log('View tokens for user:', row.user_id),
      },
    ],
  },
};

export default userListConfig;
