/**
 * UserModel List Configuration
 * 
 * @module ap
 * @form user_model_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\user_model_list.html
 * @generatedAt 2026-02-09T10:43:29.172Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface UserModel {
  model_id: number;
  name?: string;
  code?: string;
  address?: string;
  fax?: string;
  note?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const userModelListConfig: GridSchema<UserModel> = {
  name: 'user_model_list',
  queryPath: 'ap/user_model_list&table',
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
      name: 'model_id', 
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
  requiredFields: ['model_id', 'name'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.model_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.model_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.model_id),
      }
    ],
  },
};

export default userModelListConfig;
