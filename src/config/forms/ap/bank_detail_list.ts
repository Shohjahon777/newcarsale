/**
 * BankDetail List Configuration
 * 
 * @module ap
 * @form bank_detail_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\bank_detail_list.html
 * @generatedAt 2026-02-09T10:43:28.971Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface BankDetail {
  id: number;
  sname?: string;
  sindividual?: string;
  slegal?: string;
  smfo?: string;
  sakb?: string;
  sinn?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const bankDetailListConfig: GridSchema<BankDetail> = {
  name: 'bank_detail_list',
  queryPath: 'ap/bank_detail_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'sindividual', 
      label: 'Sindividual' 
    },
    { 
      name: 'slegal', 
      label: 'Slegal' 
    },
    { 
      name: 'smfo', 
      label: 'Smfo' 
    },
    { 
      name: 'sakb', 
      label: 'Sakb' 
    },
    { 
      name: 'sinn', 
      label: 'Sinn' 
    }
  ],
  filters: [
    { 
      name: 'sindividual', 
      type: 'text' 
    },
    { 
      name: 'slegal', 
      type: 'text' 
    },
    { 
      name: 'smfo', 
      type: 'text' 
    },
    { 
      name: 'sakb', 
      type: 'text' 
    },
    { 
      name: 'sinn', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['sindividual', 'sname', 'slegal', 'smfo', 'sakb', 'sinn'],
  requiredFields: ['id', 'sname', 'sindividual', 'slegal', 'smfo', 'sakb', 'sinn'],
  extraColumns: ['id'],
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
      }
    ],
  },
};

export default bankDetailListConfig;
