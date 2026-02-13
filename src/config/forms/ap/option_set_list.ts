/**
 * OptionSet List Configuration
 * 
 * @module ap
 * @form option_set_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\option_set_list.html
 * @generatedAt 2026-02-09T10:43:29.030Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface OptionSet {
  option_set_id: number;
  option_set?: string;
  option_set_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const optionSetListConfig: GridSchema<OptionSet> = {
  name: 'option_set_list',
  queryPath: 'ap/option_set_list&table',
  columns: [
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'option_set_name', 
      label: 'Option Set Name' 
    }
  ],
  filters: [
    { 
      name: 'option_set_id', 
      type: 'equal' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    }
  ],
  searchFields: ['option_set'],
  requiredFields: ['option_set_id', 'option_set'],
  extraColumns: ['option_set_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.option_set_id,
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
        id: 'select_option',
        label: 'select_option',
        permission: 'fi.select_option',
        onClick: (row) => console.log('select_option:', row.option_set_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.option_set_id),
      }
    ],
  },
};

export default optionSetListConfig;
