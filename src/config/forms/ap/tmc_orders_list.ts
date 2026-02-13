/**
 * TmcOrders List Configuration
 * 
 * @module ap
 * @form tmc_orders_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_orders_list.html
 * @generatedAt 2026-02-09T10:43:29.126Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcOrders {
  id: number;
  dealer_id?: number;
  client_id?: number;
  action_id?: number;
  count_change?: string;
  id_status?: string;
  dealer_name?: string;
  client_kind?: string;
  client_name?: string;
  action_name?: string;
  name_status?: string;
  contract_lang?: string;
  contract_code?: string;
  wtime?: string;
  contract_approved?: string;
  utime?: string;
  price?: string;
  paid_amount?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcOrdersListConfig: GridSchema<TmcOrders> = {
  name: 'tmc_orders_list',
  queryPath: 'ap/tmc_orders_list&table',
  columns: [
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'action_name', 
      label: 'Action Name' 
    },
    { 
      name: 'count_change', 
      label: 'Count Change' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'paid_amount', 
      label: 'Paid Amount' 
    }
  ],
  filters: [
    { 
      name: 'contract_code', 
      type: 'equal' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'client_name', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    }
  ],
  searchFields: ['contract_code', 'dealer_name', 'name_status', 'client_name'],
  requiredFields: ['id', 'dealer_id', 'client_id', 'action_id', 'count_change', 'id_status', 'dealer_name', 'client_kind', 'client_name', 'action_name', 'name_status', 'contract_lang', 'contract_code', 'wtime', 'contract_approved'],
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
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view_contract',
        label: 'view_contract',
        permission: 'fi.view_contract',
        onClick: (row) => console.log('view_contract:', row.id),
      },
      {
        id: 'addorders',
        label: 'addorders',
        permission: 'fi.addorders',
        onClick: (row) => console.log('addorders:', row.id),
      },
      {
        id: 'editorders',
        label: 'editorders',
        permission: 'fi.editorders',
        onClick: (row) => console.log('editorders:', row.id),
      },
      {
        id: 'set_paid_amount',
        label: 'set_paid_amount',
        permission: 'fi.set_paid_amount',
        onClick: (row) => console.log('set_paid_amount:', row.id),
      },
      {
        id: 'gen_contract',
        label: 'gen_contract',
        permission: 'fi.gen_contract',
        onClick: (row) => console.log('gen_contract:', row.id),
      }
    ],
  },
};

export default tmcOrdersListConfig;
