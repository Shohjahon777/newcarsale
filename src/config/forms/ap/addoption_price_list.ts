/**
 * Add Option Price List Configuration
 * 
 * Prices for additional options per model/modification.
 * 
 * @module ap
 * @form addoption_price_list
 * @pageType list
 * @complexity 3 - Has cascading lookups (model -> modification)
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface AddOptionPrice {
  id: number;
  model_id?: number;
  smodel?: string;
  idmodification?: number;
  smodification?: string;
  idaddoption?: number;
  saddoption?: string;
  nprice: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const addoptionPriceListConfig: GridSchema<AddOptionPrice> = {
  name: 'addoption_price_list',
  queryPath: 'ap/addoption_price_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Модель', 
      width: 180, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'smodification', 
      label: 'Модификация', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'saddoption', 
      label: 'Доп. опция', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'nprice', 
      label: 'Цена', 
      width: 150,
      align: 'right',
      format: 'amount',
    },
  ],
  filters: [
    { name: 'saddoption', type: 'text' },
    { name: 'smodification', type: 'text' },
    { name: 'smodel', type: 'text' },
  ],
  searchFields: ['saddoption', 'smodification', 'smodel'],
  requiredFields: ['id', 'model_id', 'nprice', 'idmodification', 'idaddoption', 'smodel', 'smodification', 'saddoption'],
  extraColumns: ['id', 'model_id', 'idmodification', 'idaddoption'],
  defaultSort: ['smodel'],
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
        id: 'import',
        label: 'Импорт',
        permission: 'fi.import',
        onClick: () => console.log('Open import'),
      },
    ],
  },
};

export default addoptionPriceListConfig;
