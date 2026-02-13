/**
 * Dealer Plans List Configuration
 * 
 * Sales plans per dealer with model/modification/color breakdown.
 * 
 * @module ap
 * @form dealer_plans_list
 * @pageType list
 * @complexity 3 - Has cascading lookups, import functionality
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface DealerPlan {
  plan_id: number;
  dealer_id?: number;
  dealer_name?: string;
  model_id?: number;
  model_name?: string;
  modification_id?: number;
  modification_name?: string;
  color_id?: number;
  color_name?: string;
  plan_date?: string;
  plan_month?: string;
  plan_quant: number;
  balance?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const dealerPlansListConfig: GridSchema<DealerPlan> = {
  name: 'dealer_plans_list',
  queryPath: 'ap/dealer_plans_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Модель', 
      width: 150, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'modification_name', 
      label: 'Модификация', 
      width: 180, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'color_name', 
      label: 'Цвет', 
      width: 150, 
      sortable: true,
    },
    { 
      name: 'plan_quant', 
      label: 'Плановое кол-во', 
      width: 130,
      align: 'right',
    },
    { 
      name: 'balance', 
      label: 'Остаток', 
      width: 100,
      align: 'right',
    },
  ],
  filters: [
    { name: 'plan_id', type: 'equal', extra: true },
    { name: 'model_id', type: 'select', decorateWith: 'model_name' },
    { name: 'modification_id', type: 'select', decorateWith: 'modification_name' },
    { name: 'color_id', type: 'select', decorateWith: 'color_name' },
  ],
  searchFields: ['model_name'],
  requiredFields: [
    'plan_id', 
    'model_id', 
    'model_name', 
    'dealer_id', 
    'dealer_name', 
    'modification_id', 
    'modification_name', 
    'color_id', 
    'color_name', 
    'plan_date', 
    'plan_month', 
    'plan_quant', 
    'balance'
  ],
  extraColumns: ['plan_id'],
  defaultSort: ['model_name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.plan_id,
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
      {
        id: 'template',
        label: 'Шаблон',
        permission: 'fi.template',
        onClick: () => console.log('Download template'),
      },
      {
        id: 'audit',
        label: 'История',
        permission: 'fi.audit',
        onClick: (row) => console.log('Open audit for plan:', row.plan_id),
      },
    ],
  },
};

export default dealerPlansListConfig;
