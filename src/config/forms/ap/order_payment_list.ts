/**
 * OrderPayment List Configuration
 * 
 * @module ap
 * @form order_payment_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\order_payment_list.html
 * @generatedAt 2026-02-09T10:43:29.036Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface OrderPayment {
  order_payment_id: number;
  ddate?: string;
  contract_date?: string;
  contract_code?: string;
  nAmount?: string;
  user_name?: string;
  payment_details?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const orderPaymentListConfig: GridSchema<OrderPayment> = {
  name: 'order_payment_list',
  queryPath: 'ap/order_payment_list&table',
  columns: [
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'nAmount', 
      label: 'NAmount' 
    },
    { 
      name: 'user_name', 
      label: 'User Name' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'contract_date', 
      label: 'Contract Date' 
    },
    { 
      name: 'payment_details', 
      label: 'Payment Details' 
    }
  ],
  filters: [
    { 
      name: 'ddate, user_name', 
      type: 'text' 
    },
    { 
      name: 'user_name', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    }
  ],
  searchFields: ['ddate', 'contract_code', 'nAmount'],
  requiredFields: ['order_payment_id', 'ddate', 'contract_date', 'contract_code'],
  extraColumns: ['order_payment_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.order_payment_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.order_payment_id),
      },
      {
        id: 'reportr',
        label: 'reportr',
        permission: 'fi.reportr',
        onClick: (row) => console.log('reportr:', row.order_payment_id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.order_payment_id),
      }
    ],
  },
};

export default orderPaymentListConfig;
