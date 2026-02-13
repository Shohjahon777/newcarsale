/**
 * Bankdealer List Configuration
 * 
 * @module ap
 * @form bankdealer_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\bankdealer_list.html
 * @generatedAt 2026-02-09T10:43:28.970Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Bankdealer {
  id: number;
  dealer_name?: string;
  name_ru?: string;
  name_uz?: string;
  bank_id?: number;
  dealer_id?: number;
  inn?: string;
  mfo?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const bankdealerListConfig: GridSchema<Bankdealer> = {
  name: 'bankdealer_list',
  queryPath: 'ap/bankdealer_list&table',
  columns: [
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'name_ru', 
      label: 'Name Ru' 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
    },
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'mfo', 
      label: 'Mfo' 
    }
  ],
  filters: [
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'name_uz', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'mfo', 
      type: 'text' 
    }
  ],
  searchFields: ['dealer_name', 'name_ru', 'name_uz', 'mfo', 'inn'],
  requiredFields: ['id', 'dealer_name', 'name_ru', 'name_uz', 'bank_id', 'dealer_id', 'inn'],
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

export default bankdealerListConfig;
