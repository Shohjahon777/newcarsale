/**
 * Filial (Branch) List Configuration
 * 
 * @module core
 * @form md/filial_list
 * @pageType list
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Filial {
  filial_id: number;
  name: string;
  code?: string;
  state: string;
  state_name?: string;
  user_count?: number;
  address?: string;
  phone?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const filialListConfig: GridSchema<Filial> = {
  name: 'filial_list',
  queryPath: 'core/md/filial_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Название', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'code', 
      label: 'Код', 
      width: 100, 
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
      name: 'address', 
      label: 'Адрес', 
      width: 200,
    },
    { 
      name: 'phone', 
      label: 'Телефон', 
      width: 120,
    },
  ],
  filters: [
    { name: 'filial_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'code', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'code'],
  requiredFields: ['filial_id', 'name'],
  extraColumns: ['filial_id'],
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
        label: 'Пользователи',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('View users for filial:', row.filial_id),
      },
    ],
  },
};

export default filialListConfig;
