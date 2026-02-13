/**
 * MdFilial List Configuration
 * 
 * @module core
 * @form md/filial_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\filial_list.html
 * @generatedAt 2026-02-09T10:43:54.569Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdFilial {
  filial_id: number;
  name?: string;
  timezone_code?: string;
  timezone_name?: string;
  state?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdFilialListConfig: GridSchema<MdFilial> = {
  name: 'md/filial_list',
  queryPath: 'core/md/filial_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'timezone_name', 
      label: 'Timezone Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'filial_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'timezone_code', 
      type: 'text',
      decorateWith: 'timezone_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['filial_id', 'name', 'timezone_code', 'timezone_name', 'state'],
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
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.filial_id),
      }
    ],
  },
};

export default mdFilialListConfig;
