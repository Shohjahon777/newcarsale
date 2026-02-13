/**
 * PaymentEdit List Configuration
 * 
 * @module ap
 * @form payment_edit_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\payment_edit_list.html
 * @generatedAt 2026-02-09T10:43:29.039Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface PaymentEdit {
  AMOUNT: number;
  dir?: string;
  state?: string;
  ddate?: string;
  dReg?: string;
  acc_ct?: string;
  acc_dt?: string;
  branch?: string;
  dtype?: string;
  general_id?: number;
  purpose?: string;
  inn_ct?: string;
  inn_dt?: string;
  mfo_ct?: string;
  name_ct?: string;
  name_dt?: string;
  num?: string;
  purp_code?: string;
  time?: string;
  amount?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const paymentEditListConfig: GridSchema<PaymentEdit> = {
  name: 'payment_edit_list',
  queryPath: 'ap/payment_edit_list&table',
  columns: [
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'time', 
      label: 'Time' 
    },
    { 
      name: 'acc_ct', 
      label: 'Acc Ct' 
    },
    { 
      name: 'acc_dt', 
      label: 'Acc Dt' 
    },
    { 
      name: 'branch', 
      label: 'Branch' 
    },
    { 
      name: 'dtype', 
      label: 'Dtype' 
    },
    { 
      name: 'general_id', 
      label: 'General Id' 
    },
    { 
      name: 'inn_ct', 
      label: 'Inn Ct' 
    },
    { 
      name: 'inn_dt', 
      label: 'Inn Dt' 
    },
    { 
      name: 'purp_code', 
      label: 'Purp Code' 
    },
    { 
      name: 'purpose', 
      label: 'Purpose' 
    },
    { 
      name: 'mfo_ct', 
      label: 'Mfo Ct' 
    },
    { 
      name: 'name_ct', 
      label: 'Name Ct' 
    },
    { 
      name: 'name_dt', 
      label: 'Name Dt' 
    },
    { 
      name: 'num', 
      label: 'Num' 
    },
    { 
      name: 'amount', 
      label: 'Amount' 
    }
  ],
  filters: [
    { 
      name: 'general_id', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    },
    { 
      name: 'time', 
      type: 'text' 
    },
    { 
      name: 'purp_code', 
      type: 'text' 
    }
  ],
  searchFields: ['general_id', 'ddate', 'time', 'purp_code'],
  requiredFields: ['AMOUNT', 'dir', 'state', 'ddate', 'dReg', 'acc_ct', 'acc_dt', 'branch', 'dtype', 'general_id', 'purpose', 'inn_ct', 'inn_dt', 'mfo_ct', 'name_ct', 'name_dt', 'num', 'purp_code', 'time'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.AMOUNT,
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
        onClick: (row) => console.log('audit:', row.AMOUNT),
      }
    ],
  },
};

export default paymentEditListConfig;
