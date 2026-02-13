/**
 * Role List Configuration
 * 
 * @module core
 * @form md/role_list
 * @pageType list
 * @manual true - Contains custom logic
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Role {
  role_id: number;
  name: string;
  pcode?: string;
  state: string;
  state_name?: string;
  user_count?: number;
  form_count?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const roleListConfig: GridSchema<Role> = {
  name: 'role_list',
  queryPath: 'core/md/role_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Название', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
    { 
      name: 'user_count', 
      label: 'Пользователей', 
      width: 120,
      align: 'right',
    },
    { 
      name: 'form_count', 
      label: 'Форм', 
      width: 100,
      align: 'right',
    },
  ],
  filters: [
    { name: 'role_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'state_name'],
  requiredFields: ['role_id', 'name', 'state', 'pcode'],
  extraColumns: ['role_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.role_id,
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
        label: 'Привязать пользователей',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('Bind users to role:', row.role_id),
      },
      {
        id: 'bind_forms',
        label: 'Привязать формы',
        permission: 'fi.bind_forms',
        onClick: (row) => console.log('Bind forms to role:', row.role_id),
      },
    ],
  },
};

export default roleListConfig;
