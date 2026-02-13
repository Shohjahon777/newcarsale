/**
 * MsTaskGroup List Configuration
 * 
 * @module core
 * @form ms/task_group_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\ms\task_group_list.html
 * @generatedAt 2026-02-09T10:43:54.586Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MsTaskGroup {
  task_group_id: number;
  name?: string;
  state_name?: string;
  count_child?: string;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const msTaskGroupListConfig: GridSchema<MsTaskGroup> = {
  name: 'ms/task_group_list',
  queryPath: 'core/ms/task_group_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'count_child', 
      label: 'Count Child' 
    }
  ],
  filters: [
    { 
      name: 'task_group_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['task_group_id', 'name'],
  extraColumns: ['task_group_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.task_group_id,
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
        id: 'child',
        label: 'child',
        permission: 'fi.child',
        onClick: (row) => console.log('child:', row.task_group_id),
      },
      {
        id: 'group_settings',
        label: 'group_settings',
        permission: 'fi.group_settings',
        onClick: (row) => console.log('group_settings:', row.task_group_id),
      }
    ],
  },
};

export default msTaskGroupListConfig;
