/**
 * Wholesale List Configuration
 * 
 * @module ap
 * @form wholesale_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\wholesale_list.html
 * @generatedAt 2026-02-09T10:43:29.182Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Wholesale {
  dealer_id: number;
  order_id?: number;
  model_id?: number;
  state?: string;
  contract_code?: string;
  client_id?: number;
  contract_date?: string;
  contract_approved?: string;
  contract_generated?: string;
  vin_code?: string;
  code?: string;
  hold?: string;
  return_state?: string;
  order_kind?: string;
  pickup_to?: string;
  contract_regenerate?: string;
  sagentdealer?: string;
  state_sap?: string;
  faktura_document_id?: number;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  dealer_name?: string;
  order_date?: string;
  state_name?: string;
  view_state_name?: string;
  producing_date?: string;
  price_first?: string;
  paidinfolastamount?: string;
  paidinfofirstamount?: string;
  prepayment_amount?: string;
  price?: string;
  remain_amount?: string;
  paid_amount?: string;
  phone_number?: string;
  contract_lang?: string;
  option_set?: string;
  real_option_set?: string;
  contract_approved_name?: string;
  state_expired_on?: string;
  region_name?: string;
  state_changed_on?: string;
  t_timestamp?: string;
  contract_generated_name?: string;
  dealer_approved_name?: string;
  queue_no?: string;
  client_kind_name?: string;
  pickup_from_name?: string;
  pickup_to_name?: string;
  user_kind?: string;
  client_passport?: string;
  expecting_date?: string;
  action_name?: string;
  payment_months?: string;
  cmonth_amount?: string;
  client_lizing_name?: string;
  client_lizing_inn?: string;
  group_code?: string;
  paidinfofirstdate?: string;
  paidinfolastdate?: string;
  paidpersent?: string;
  order_kind_name?: string;
  view_state?: string;
  modification_id?: number;
  color_id?: number;
  dealer_approved?: string;
  user_kind_name?: string;
  action_id?: number;
  state_sap_name?: string;
  hold_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const wholesaleListConfig: GridSchema<Wholesale> = {
  name: 'wholesale_list',
  queryPath: 'ap/wholesale_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'order_date', 
      label: 'Order Date' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'view_state_name', 
      label: 'View State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, row.view_state) 
    },
    { 
      name: 'producing_date', 
      label: 'Producing Date',
      asHtml: true 
    },
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    },
    { 
      name: 'price_first', 
      label: 'Price First' 
    },
    { 
      name: 'paidinfolastamount', 
      label: 'Paidinfolastamount' 
    },
    { 
      name: 'paidinfofirstamount', 
      label: 'Paidinfofirstamount' 
    },
    { 
      name: 'prepayment_amount', 
      label: 'Prepayment Amount' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'remain_amount', 
      label: 'Remain Amount' 
    },
    { 
      name: 'paid_amount', 
      label: 'Paid Amount' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'faktura_document_id', 
      label: 'Faktura Document Id' 
    },
    { 
      name: 'hold', 
      label: 'Hold' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'order_date', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'order_kind', 
      type: 'text',
      decorateWith: 'order_kind_name' 
    },
    { 
      name: 'view_state', 
      type: 'text',
      decorateWith: 'view_state_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'order_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'contract_approved', 
      type: 'text',
      decorateWith: 'contract_approved_name',
      extra: true 
    },
    { 
      name: 'contract_generated', 
      type: 'text',
      decorateWith: 'contract_generated_name',
      extra: true 
    },
    { 
      name: 'dealer_approved', 
      type: 'text',
      decorateWith: 'dealer_approved_name',
      extra: true 
    },
    { 
      name: 'paid_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'remain_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'producing_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'expecting_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'user_kind', 
      type: 'text',
      decorateWith: 'user_kind_name' 
    },
    { 
      name: 'action_id', 
      type: 'text',
      decorateWith: 'action_name',
      extra: true 
    },
    { 
      name: 'prepayment_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'client_lizing_inn', 
      type: 'text' 
    },
    { 
      name: 'client_lizing_name', 
      type: 'text' 
    },
    { 
      name: 'sagentdealer', 
      type: 'text' 
    },
    { 
      name: 'state_sap', 
      type: 'text',
      decorateWith: 'state_sap_name' 
    },
    { 
      name: 'hold', 
      type: 'text',
      decorateWith: 'hold_name' 
    }
  ],
  searchFields: ['vin_code', 'client_name', 'model_name', 'contract_code', 'client_inn', 'client_lizing_name', 'client_lizing_inn', 'group_code', 'sagentdealer'],
  requiredFields: ['dealer_id', 'order_id', 'model_id', 'state', 'contract_code', 'client_id', 'contract_date', 'contract_approved', 'contract_generated', 'vin_code', 'code', 'hold', 'return_state', 'order_kind', 'pickup_to', 'contract_regenerate', 'sagentdealer', 'state_sap', 'faktura_document_id'],
  extraColumns: ['vin_code', 'contract_lang', 'order_id', 'option_set', 'real_option_set', 'contract_approved_name', 'state_expired_on', 'region_name', 'state_changed_on', 't_timestamp', 'contract_generated_name', 'dealer_approved_name', 'queue_no', 'client_kind_name', 'pickup_from_name', 'pickup_to_name', 'user_kind', 'client_passport', 'expecting_date', 'action_name', 'payment_months', 'cmonth_amount', 'prepayment_amount', 'client_lizing_name', 'sagentdealer', 'client_lizing_inn', 'group_code', 'paidinfofirstamount', 'paidinfolastamount', 'paidinfofirstdate', 'paidinfolastdate', 'paidpersent'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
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
        id: 'approve_contract',
        label: 'approve_contract',
        permission: 'fi.approve_contract',
        onClick: (row) => console.log('approve_contract:', row.dealer_id),
      },
      {
        id: 'cancel_order',
        label: 'cancel_order',
        permission: 'fi.cancel_order',
        onClick: (row) => console.log('cancel_order:', row.dealer_id),
      },
      {
        id: 'send_sms_reminder',
        label: 'send_sms_reminder',
        permission: 'fi.send_sms_reminder',
        onClick: (row) => console.log('send_sms_reminder:', row.dealer_id),
      },
      {
        id: 'unhold',
        label: 'unhold',
        permission: 'fi.unhold',
        onClick: (row) => console.log('unhold:', row.dealer_id),
      },
      {
        id: 'view_contract',
        label: 'view_contract',
        permission: 'fi.view_contract',
        onClick: (row) => console.log('view_contract:', row.dealer_id),
      }
    ],
  },
};

export default wholesaleListConfig;
