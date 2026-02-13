/**
 * ModificationPrice List Configuration
 * 
 * @module ap
 * @form modification_price_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\modification_price_list.html
 * @generatedAt 2026-02-09T10:43:29.008Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ModificationPrice {
  id: number;
  modification_id?: number;
  model_id?: number;
  model_name?: string;
  modification_name?: string;
  begin_date?: string;
  end_date?: string;
  price?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const modificationPriceListConfig: GridSchema<ModificationPrice> = {
  name: 'modification_price_list',
  queryPath: 'ap/modification_price_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'begin_date', 
      label: 'Begin Date' 
    },
    { 
      name: 'end_date', 
      label: 'End Date' 
    }
  ],
  filters: [
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'price', 
      type: 'text' 
    },
    { 
      name: 'begin_date', 
      type: 'text' 
    },
    { 
      name: 'end_date', 
      type: 'text' 
    }
  ],
  searchFields: ['model_name', 'modification_name'],
  requiredFields: ['id', 'modification_id', 'model_id', 'model_name', 'modification_name', 'begin_date', 'end_date', 'price'],
  extraColumns: ['id', 'modification_id', 'model_id'],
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      },
      {
        id: 'price_option',
        label: 'price_option',
        permission: 'fi.price_option',
        onClick: (row) => console.log('price_option:', row.id),
      }
    ],
  },
};

export default modificationPriceListConfig;
