/**
 * Option List Configuration
 * 
 * @module ap
 * @form option_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\option_list.html
 * @generatedAt 2026-02-09T10:43:29.028Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Option {
  option_id: number;
  name_en?: string;
  name_ru?: string;
  name_uz?: string;
  code?: string;
  imgsha?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const optionListConfig: GridSchema<Option> = {
  name: 'option_list',
  queryPath: 'ap/option_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name_en', 
      label: 'Name En' 
    },
    { 
      name: 'name_ru', 
      label: 'Name Ru' 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
    }
  ],
  filters: [
    { 
      name: 'option_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name_en', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'name_uz', 
      type: 'text' 
    }
  ],
  searchFields: ['name_en', 'name_ru', 'name_uz', 'code'],
  requiredFields: ['option_id', 'name_en', 'name_ru', 'name_uz', 'code', 'imgsha'],
  extraColumns: ['option_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.option_id,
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
        onClick: (row) => console.log('audit:', row.option_id),
      }
    ],
  },
};

export default optionListConfig;
