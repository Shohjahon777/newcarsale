/**
 * ProducingPlan List Configuration
 * 
 * @module ap
 * @form producing_plan_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\producing_plan_list.html
 * @generatedAt 2026-02-09T10:43:29.040Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ProducingPlan {
  plan_id: number;
  model_id?: number;
  model_name?: string;
  modification_id?: number;
  modification_name?: string;
  color_id?: number;
  color_name?: string;
  plan_date?: string;
  plan_month?: string;
  plan_quant?: string;
  balance?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const producingPlanListConfig: GridSchema<ProducingPlan> = {
  name: 'producing_plan_list',
  queryPath: 'ap/producing_plan_list&table',
  columns: [
    { 
      name: 'plan_month', 
      label: 'Plan Month' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'plan_quant', 
      label: 'Plan Quant' 
    },
    { 
      name: 'balance', 
      label: 'Balance' 
    }
  ],
  filters: [
    { 
      name: 'plan_id', 
      type: 'equal' 
    },
    { 
      name: 'plan_date', 
      type: 'text' 
    },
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
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    }
  ],
  searchFields: ['model_name'],
  requiredFields: ['plan_id', 'model_id', 'model_name', 'modification_id', 'modification_name', 'color_id', 'color_name', 'plan_date', 'plan_month', 'plan_quant', 'balance'],
  extraColumns: ['plan_id'],
  defaultSort: ['name'],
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.plan_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.plan_id),
      }
    ],
  },
};

export default producingPlanListConfig;
