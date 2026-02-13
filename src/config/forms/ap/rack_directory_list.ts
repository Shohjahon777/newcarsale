/**
 * RackDirectory List Configuration
 * 
 * @module ap
 * @form rack_directory_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\rack_directory_list.html
 * @generatedAt 2026-02-09T10:43:29.043Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface RackDirectory {
  id: number;
  ID_STORE?: string;
  name_store?: string;
  address_store?: string;
  name_?: string;
  state?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const rackDirectoryListConfig: GridSchema<RackDirectory> = {
  name: 'rack_directory_list',
  queryPath: 'ap/rack_directory_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'address_store', 
      label: 'Address Store' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text' 
    },
    { 
      name: 'address_store', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['ADDRESS', 'name_', 'name_store'],
  requiredFields: ['id', 'ID_STORE', 'name_store', 'address_store', 'name_', 'state'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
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
        id: 'selectForPrint',
        label: 'selectForPrint',
        permission: 'fi.selectForPrint',
        onClick: (row) => console.log('selectForPrint:', row.id),
      },
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      }
    ],
  },
};

export default rackDirectoryListConfig;
