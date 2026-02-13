/**
 * TmcContract List Configuration
 * 
 * @module ap
 * @form tmc_contract_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_contract_list.html
 * @generatedAt 2026-02-09T10:43:29.090Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcContract {
  id: number;
  contract?: string;
  delivery_note?: string;
  delivery_date?: string;
  unloading_place?: string;
  delivery_terms?: string;
  payment_terms?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcContractListConfig: GridSchema<TmcContract> = {
  name: 'tmc_contract_list',
  queryPath: 'ap/tmc_contract_list&table',
  columns: [
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'delivery_note', 
      label: 'Delivery Note' 
    },
    { 
      name: 'delivery_date', 
      label: 'Delivery Date' 
    },
    { 
      name: 'unloading_place', 
      label: 'Unloading Place' 
    },
    { 
      name: 'delivery_terms', 
      label: 'Delivery Terms' 
    },
    { 
      name: 'payment_terms', 
      label: 'Payment Terms' 
    }
  ],
  filters: [
    { 
      name: 'contract', 
      type: 'equal' 
    }
  ],
  searchFields: ['contract'],
  requiredFields: ['id', 'contract', 'delivery_note', 'delivery_date', 'unloading_place', 'delivery_terms', 'payment_terms'],
  extraColumns: ['id'],
  defaultSort: ['delivery_date'],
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
  },
};

export default tmcContractListConfig;
