/**
 * OrderGroup List Configuration
 * 
 * @module ap
 * @form order_group_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\order_group_list.html
 * @generatedAt 2026-02-09T10:43:29.031Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface OrderGroup {
  order_group_id: number;
  group_code?: string;
  contract_serial_number?: string;
  access_state?: string;
  group_date?: string;
  max_price_all?: string;
  paid_price_all?: string;
  idclientlizing?: string;
  client?: string;
  nCountAll?: string;
  nCountActive?: string;
  nCountCancelled?: string;
  nCountArchived?: string;
  state?: string;
  view_state_name?: string;
  sagentdealer?: string;
  rasp_doc?: string;
  dealer_name?: string;
  source_finan_name?: string;
  remain_price?: string;
  rasp_date?: string;
  client_id?: number;
  dealer_id?: number;
  view_state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const orderGroupListConfig: GridSchema<OrderGroup> = {
  name: 'order_group_list',
  queryPath: 'ap/order_group_list&table',
  columns: [
    { 
      name: 'group_code', 
      label: 'Group Code' 
    },
    { 
      name: 'contract_serial_number', 
      label: 'Contract Serial Number' 
    },
    { 
      name: 'group_date', 
      label: 'Group Date' 
    },
    { 
      name: 'client', 
      label: 'Client' 
    },
    { 
      name: 'nCountAll', 
      label: 'NCountAll' 
    },
    { 
      name: 'nCountActive', 
      label: 'NCountActive' 
    },
    { 
      name: 'nCountCancelled', 
      label: 'NCountCancelled' 
    },
    { 
      name: 'nCountArchived', 
      label: 'NCountArchived' 
    },
    { 
      name: 'state', 
      label: 'State' 
    },
    { 
      name: 'view_state_name', 
      label: 'View State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, row.view_state) 
    },
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    }
  ],
  filters: [
    { 
      name: 'order_group_id', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'group_code', 
      type: 'text' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'view_state', 
      type: 'text',
      decorateWith: 'view_state_name' 
    },
    { 
      name: 'group_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'sagentdealer', 
      type: 'text' 
    },
    { 
      name: 'rasp_date', 
      type: 'text' 
    }
  ],
  searchFields: ['group_code', 'rasp_doc', 'group_date', 'sagentdealer', 'client', 'dealer_name', 'contract_serial_number'],
  requiredFields: ['order_group_id', 'group_code', 'contract_serial_number', 'access_state', 'group_date', 'max_price_all', 'paid_price_all', 'idclientlizing'],
  extraColumns: ['order_group_id', 'rasp_doc', 'dealer_name', 'source_finan_name', 'max_price_all', 'paid_price_all', 'remain_price', 'rasp_date', 'idclientlizing'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.order_group_id,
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
        id: 'select_color',
        label: 'select_color',
        permission: 'fi.select_color',
        onClick: (row) => console.log('select_color:', row.order_group_id),
      },
      {
        id: 'view_group_contract',
        label: 'view_group_contract',
        permission: 'fi.view_group_contract',
        onClick: (row) => console.log('view_group_contract:', row.order_group_id),
      },
      {
        id: 'group_bind_vin_code',
        label: 'group_bind_vin_code',
        permission: 'fi.group_bind_vin_code',
        onClick: (row) => console.log('group_bind_vin_code:', row.order_group_id),
      },
      {
        id: 'group_archive_order',
        label: 'group_archive_order',
        permission: 'fi.group_archive_order',
        onClick: (row) => console.log('group_archive_order:', row.order_group_id),
      },
      {
        id: 'group_order_can',
        label: 'group_order_can',
        permission: 'fi.group_order_can',
        onClick: (row) => console.log('group_order_can:', row.order_group_id),
      }
    ],
  },
};

export default orderGroupListConfig;
