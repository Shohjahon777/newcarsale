/**
 * MsTaskType List Configuration
 * 
 * @module core
 * @form ms/task_type_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\ms\task_type_list.html
 * @generatedAt 2026-02-09T10:43:54.590Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MsTaskType {
  task_type_id: number;
  name?: string;
  text_color?: string;
  background_color?: string;
  task_group_id?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const msTaskTypeListConfig: GridSchema<MsTaskType> = {
  name: 'ms/task_type_list',
  queryPath: 'core/ms/task_type_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      asHtml: true,
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['task_type_id', 'name', 'text_color', 'background_color', 'task_group_id'],
  extraColumns: ['task_type_id', 'task_group_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.task_type_id,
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

export default msTaskTypeListConfig;
