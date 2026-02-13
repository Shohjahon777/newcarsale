/**
 * MdFilialUser List Configuration
 * 
 * @module core
 * @form md/filial_user_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\filial_user_list.html
 * @generatedAt 2026-02-09T10:43:54.571Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdFilialUser {
  user_id: number;
  name?: string;
  manager_name?: string;
  login?: string;
  role_names?: string;
  state_name?: string;
  manager_id?: number;
  role_ids?: string;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdFilialUserListConfig: GridSchema<MdFilialUser> = {
  name: 'md/filial_user_list',
  queryPath: 'core/md/filial_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 200,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name', 
      width: 200 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 200,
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
      width: 160,
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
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
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'manager_name', 'login'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    row: [
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      },
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.user_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.user_id),
      }
    ],
  },
};

export default mdFilialUserListConfig;
