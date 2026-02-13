/**
 * AddoptionRule List Configuration
 * 
 * @module ap
 * @form addoption_rule_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\addoption_rule_list.html
 * @generatedAt 2026-02-09T10:43:28.963Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface AddoptionRule {
  id: number;
  idaddoptionset?: string;
  idaddoption?: string;
  idaddoptionto?: string;
  srule?: string;
  saddoptionset?: string;
  saddoption?: string;
  saddoptionto?: string;
  srule_name?: string;
  stext?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const addoptionRuleListConfig: GridSchema<AddoptionRule> = {
  name: 'addoption_rule_list',
  queryPath: 'ap/addoption_rule_list&table',
  columns: [
    { 
      name: 'saddoptionset', 
      label: 'Saddoptionset' 
    },
    { 
      name: 'saddoption', 
      label: 'Saddoption' 
    },
    { 
      name: 'saddoptionto', 
      label: 'Saddoptionto' 
    },
    { 
      name: 'srule_name', 
      label: 'Srule Name' 
    }
  ],
  filters: [
    { 
      name: 'saddoptionset', 
      type: 'text' 
    },
    { 
      name: 'saddoption', 
      type: 'text' 
    },
    { 
      name: 'saddoptionto', 
      type: 'text' 
    },
    { 
      name: 'srule_name', 
      type: 'text' 
    },
    { 
      name: 'stext', 
      type: 'text' 
    }
  ],
  searchFields: ['saddoptionset', 'saddoption', 'saddoptionto', 'srule', 'srule_name'],
  requiredFields: ['id', 'idaddoptionset', 'idaddoption', 'idaddoptionto', 'srule', 'saddoptionset', 'saddoption', 'saddoptionto', 'srule_name'],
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
      }
    ],
  },
};

export default addoptionRuleListConfig;
