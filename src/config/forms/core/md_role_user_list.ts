/**
 * MdRoleUser List Configuration
 * 
 * @module core
 * @form md/role_user_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\role_user_list.html
 * @generatedAt 2026-02-09T10:43:54.576Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdRoleUser {
  user_id: number;
  name?: string;
  login?: string;
  gender_name?: string;
  gender?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdRoleUserListConfig: GridSchema<MdRoleUser> = {
  name: 'md/role_user_list',
  queryPath: 'core/md/role_user_list&table',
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
      name: 'gender_name', 
      label: 'Gender Name' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'gender', 
      type: 'text',
      decorateWith: 'gender_name' 
    }
  ],
  searchFields: ['name', 'login'],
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
      },
      {
        id: 'open_attach',
        label: 'open_attach',
        permission: 'fi.open_attach',
        onClick: (row) => console.log('open_attach:', row.user_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      }
    ],
  },
};

export default mdRoleUserListConfig;
