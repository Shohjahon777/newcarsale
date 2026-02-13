/**
 * TmcRequests List Configuration
 * 
 * @module ap
 * @form tmc_requests_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_requests_list.html
 * @generatedAt 2026-02-09T10:43:29.133Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcRequests {
  id: number;
  dealer_id?: number;
  store_id?: number;
  dealer_name?: string;
  request_number?: string;
  movement_id?: number;
  store_name?: string;
  all_price?: string;
  request_state?: string;
  request_approved?: string;
  wtime?: string;
  utime?: string;
  request_status?: string;
  paid_amount?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcRequestsListConfig: GridSchema<TmcRequests> = {
  name: 'tmc_requests_list',
  queryPath: 'ap/tmc_requests_list&table',
  columns: [
    { 
      name: 'store_name', 
      label: 'Store Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'request_number', 
      label: 'Request Number' 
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
      name: 'request_status', 
      label: 'Request Status',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'store_name', 
      type: 'text' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'request_number', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'request_status', 
      type: 'text' 
    }
  ],
  searchFields: ['dealer_name', 'store_name', 'request_number'],
  requiredFields: ['id', 'dealer_id', 'store_id', 'dealer_name', 'request_number', 'movement_id', 'store_name', 'all_price', 'request_state', 'request_approved'],
  extraColumns: ['id', 'all_price', 'paid_amount'],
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
        id: 'editTmc',
        label: 'editTmc',
        permission: 'fi.editTmc',
        onClick: (row) => console.log('editTmc:', row.id),
      },
      {
        id: 'archive_request',
        label: 'archive_request',
        permission: 'fi.archive_request',
        onClick: (row) => console.log('archive_request:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      },
      {
        id: 'set_paid_amount',
        label: 'set_paid_amount',
        permission: 'fi.set_paid_amount',
        onClick: (row) => console.log('set_paid_amount:', row.id),
      }
    ],
  },
};

export default tmcRequestsListConfig;
