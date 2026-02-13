/**
 * ModificationOptionSet List Configuration
 * 
 * @module ap
 * @form modification_option_set_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\modification_option_set_list.html
 * @generatedAt 2026-02-09T10:43:29.006Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ModificationOptionSet {
  modification_option_id: number;
  model_name?: string;
  model_code?: string;
  modification_name?: string;
  option_set?: string;
  modification_code?: string;
  model_id2?: string;
  modification_id?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const modificationOptionSetListConfig: GridSchema<ModificationOptionSet> = {
  name: 'modification_option_set_list',
  queryPath: 'ap/modification_option_set_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'model_code', 
      label: 'Model Code' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'modification_code', 
      label: 'Modification Code' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    }
  ],
  filters: [
    { 
      name: 'model_id2', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    }
  ],
  searchFields: ['model_name', 'modification_name', 'option_set'],
  requiredFields: ['modification_option_id', 'model_name', 'model_code', 'modification_name', 'option_set', 'modification_code'],
  extraColumns: ['modification_option_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.modification_option_id,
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.modification_option_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.modification_option_id),
      }
    ],
  },
};

export default modificationOptionSetListConfig;
