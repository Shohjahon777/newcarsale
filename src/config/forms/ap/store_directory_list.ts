/**
 * StoreDirectory List Configuration
 * 
 * @module ap
 * @form store_directory_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\store_directory_list.html
 * @generatedAt 2026-02-09T10:43:29.070Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface StoreDirectory {
  id: number;
  ADDRESS?: string;
  id_responsible?: string;
  name_?: string;
  fio?: string;
  state?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const storeDirectoryListConfig: GridSchema<StoreDirectory> = {
  name: 'store_directory_list',
  queryPath: 'ap/store_directory_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'fio', 
      label: 'Fio' 
    },
    { 
      name: 'ADDRESS', 
      label: 'ADDRESS' 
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
      name: 'id_responsible', 
      type: 'text' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'ADDRESS', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['ADDRESS', 'name_', 'id_responsible', 'fio'],
  requiredFields: ['id', 'ADDRESS', 'id_responsible', 'name_', 'fio', 'state'],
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
  },
};

export default storeDirectoryListConfig;
