/**
 * ResponsibleDirectory List Configuration
 * 
 * @module ap
 * @form responsible_directory_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\responsible_directory_list.html
 * @generatedAt 2026-02-09T10:43:29.048Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ResponsibleDirectory {
  id: number;
  fio?: string;
  state?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const responsibleDirectoryListConfig: GridSchema<ResponsibleDirectory> = {
  name: 'responsible_directory_list',
  queryPath: 'ap/responsible_directory_list&table',
  columns: [
    { 
      name: 'fio', 
      label: 'Fio' 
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
      name: 'fio', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['fio'],
  requiredFields: ['id', 'fio', 'state'],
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

export default responsibleDirectoryListConfig;
