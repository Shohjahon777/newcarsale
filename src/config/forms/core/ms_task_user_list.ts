/**
 * MsTaskUser List Configuration
 * 
 * @module core
 * @form ms/task_user_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\ms\task_user_list.html
 * @generatedAt 2026-02-09T10:43:54.591Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MsTaskUser {
  user_id: number;
  name?: string;
  person_id?: number;
  filial_names?: string;
  login?: string;
  role_names?: string;
  state_name?: string;
  filial_ids?: string;
  state?: string;
  role_ids?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const msTaskUserListConfig: GridSchema<MsTaskUser> = {
  name: 'ms/task_user_list',
  queryPath: 'core/ms/task_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 200,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'filial_names', 
      label: 'Filial Names', 
      width: 160 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Role Names', 
      width: 160 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 120,
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'filial_ids', 
      type: 'text',
      decorateWith: 'filial_names' 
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
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    }
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name', 'person_id'],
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
  },
};

export default msTaskUserListConfig;
