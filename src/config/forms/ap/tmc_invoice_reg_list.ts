/**
 * TmcInvoiceReg List Configuration
 * 
 * @module ap
 * @form tmc_invoice_reg_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_invoice_reg_list.html
 * @generatedAt 2026-02-09T10:43:29.100Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcInvoiceReg {
  id: number;
  invoice?: string;
  date_invoice?: string;
  contract?: string;
  name_status?: string;
  agreement?: string;
  id_contract?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcInvoiceRegListConfig: GridSchema<TmcInvoiceReg> = {
  name: 'tmc_invoice_reg_list',
  queryPath: 'ap/tmc_invoice_reg_list&table',
  columns: [
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'agreement', 
      label: 'Agreement' 
    },
    { 
      name: 'date_invoice', 
      label: 'Date Invoice' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'contract', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    },
    { 
      name: 'agreement', 
      type: 'text' 
    },
    { 
      name: 'date_invoice', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text' 
    }
  ],
  searchFields: ['invoice'],
  requiredFields: ['id', 'invoice', 'date_invoice', 'contract', 'name_status', 'agreement', 'id_contract'],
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
        id: 'linkreginvoice',
        label: 'linkreginvoice',
        permission: 'fi.linkreginvoice',
        onClick: (row) => console.log('linkreginvoice:', row.id),
      },
      {
        id: 'edittmc',
        label: 'edittmc',
        permission: 'fi.edittmc',
        onClick: (row) => console.log('edittmc:', row.id),
      }
    ],
  },
};

export default tmcInvoiceRegListConfig;
