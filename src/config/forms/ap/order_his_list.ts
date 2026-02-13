/**
 * OrderHis List Configuration
 * 
 * @module ap
 * @form order_his_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\order_his_list.html
 * @generatedAt 2026-02-09T10:43:29.034Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface OrderHis {
  dealer_id: number;
  police_invoice_id?: number;
  order_id?: number;
  ban?: string;
  director_name?: string;
  director_inn?: string;
  action_id?: number;
  contract_code?: string;
  state?: string;
  order_approved?: string;
  client_email?: string;
  contract_date?: string;
  contract_generated?: string;
  cancelled_state?: string;
  sagentdealer?: string;
  state_sap?: string;
  client_kind?: string;
  guid?: string;
  vin_code?: string;
  g7a?: string;
  g7b?: string;
  g7c?: string;
  dealer_name?: string;
  client_name?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  order_date?: string;
  cancelled_date?: string;
  state_name?: string;
  price_first?: string;
  price?: string;
  phone_number?: string;
  contract_serial_number?: string;
  discontCount?: string;
  expiredPayCount?: string;
  discontAmt?: string;
  expiredPayAmt?: string;
  paid_state?: string;
  inherit?: string;
  faktura_document_id?: number;
  send_faktura_state?: string;
  ban_state?: string;
  ban_state_name?: string;
  BAN_NUMBER?: string;
  BAN_DATE_CREATE?: string;
  BAN_ORGANISATION?: string;
  BAN_REPRESENTATIVE?: string;
  contract_lang?: string;
  description?: string;
  option_set?: string;
  produced_date?: string;
  region_name?: string;
  client_address?: string;
  real_option_set?: string;
  order_approved_name?: string;
  code?: string;
  client_kind_name?: string;
  has_payment_name?: string;
  cancelled_note?: string;
  contract_type?: string;
  user_name?: string;
  user_kind?: string;
  client_passport?: string;
  action_name?: string;
  prepayment_amount?: string;
  paid_amount?: string;
  paidinfofirstamount?: string;
  paidinfolastamount?: string;
  paidinfofirstdate?: string;
  client_inn?: string;
  paidinfolastdate?: string;
  group_code?: string;
  engine_code?: string;
  client_id?: number;
  model_id?: number;
  modification_id?: number;
  color_id?: number;
  user_id?: number;
  has_payment?: string;
  faktura_state?: string;
  user_kind_name?: string;
  order_kind?: string;
  order_kind_name?: string;
  addoptions_exists?: string;
  addoptions_exists_name?: string;
  expiredpayamt?: string;
  state_sap_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const orderHisListConfig: GridSchema<OrderHis> = {
  name: 'order_his_list',
  queryPath: 'ap/order_his_list&table',
  columns: [
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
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
      name: 'order_date', 
      label: 'Order Date',
      sortBy: 'order_time' 
    },
    { 
      name: 'cancelled_date', 
      label: 'Cancelled Date' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'client_email', 
      label: 'Client Email' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, row.state) 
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
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'contract_serial_number', 
      label: 'Contract Serial Number' 
    },
    { 
      name: 'discontCount', 
      label: 'DiscontCount' 
    },
    { 
      name: 'expiredPayCount', 
      label: 'ExpiredPayCount' 
    },
    { 
      name: 'discontAmt', 
      label: 'DiscontAmt' 
    },
    { 
      name: 'expiredPayAmt', 
      label: 'ExpiredPayAmt' 
    },
    { 
      name: 'paid_state', 
      label: 'Paid State',
      asHtml: true 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    },
    { 
      name: 'inherit', 
      label: 'Inherit' 
    },
    { 
      name: 'faktura_document_id', 
      label: 'Faktura Document Id' 
    },
    { 
      name: 'send_faktura_state', 
      label: 'Send Faktura State' 
    },
    { 
      name: 'ban_state_name', 
      label: 'Ban State Name',
      render: (row) => renderStatusBadge(row, row.ban_state) 
    },
    { 
      name: 'BAN_NUMBER', 
      label: 'BAN NUMBER' 
    },
    { 
      name: 'BAN_DATE_CREATE', 
      label: 'BAN DATE CREATE' 
    },
    { 
      name: 'BAN_ORGANISATION', 
      label: 'BAN ORGANISATION' 
    },
    { 
      name: 'BAN_REPRESENTATIVE', 
      label: 'BAN REPRESENTATIVE' 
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
      name: 'client_inn', 
      type: 'text' 
    },
    { 
      name: 'paid_state', 
      type: 'text',
      decorateWith: 'paid_state' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'order_date', 
      type: 'text' 
    },
    { 
      name: 'cancelled_date', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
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
      name: 'user_id', 
      type: 'text',
      decorateWith: 'user_name',
      extra: true 
    },
    { 
      name: 'order_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'paid_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'order_approved', 
      type: 'text',
      decorateWith: 'order_approved_name',
      extra: true 
    },
    { 
      name: 'client_kind', 
      type: 'text',
      decorateWith: 'client_kind_name',
      extra: true 
    },
    { 
      name: 'has_payment', 
      type: 'text',
      decorateWith: 'has_payment_name',
      extra: true 
    },
    { 
      name: 'cancelled_note', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'send_faktura_state', 
      type: 'text',
      decorateWith: 'faktura_state',
      extra: true 
    },
    { 
      name: 'user_kind', 
      type: 'text',
      decorateWith: 'user_kind_name' 
    },
    { 
      name: 'order_kind', 
      type: 'text',
      decorateWith: 'order_kind_name' 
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
      name: 'sagentdealer', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'addoptions_exists', 
      type: 'text',
      decorateWith: 'addoptions_exists_name' 
    },
    { 
      name: 'expiredpayamt', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'state_sap', 
      type: 'text',
      decorateWith: 'state_sap_name' 
    }
  ],
  searchFields: ['vin_code', 'client_name', 'modification_name', 'client_inn', 'contract_code'],
  requiredFields: ['dealer_id', 'police_invoice_id', 'order_id', 'ban', 'director_name', 'director_inn', 'action_id', 'contract_code', 'state', 'order_approved', 'client_email', 'contract_date', 'contract_generated', 'cancelled_state', 'sagentdealer', 'state_sap', 'client_kind', 'guid', 'vin_code', 'g7a', 'g7b', 'g7c'],
  extraColumns: ['vin_code', 'order_id', 'contract_lang', 'description', 'option_set', 'discontCount', 'expiredPayCount', 'discontAmt', 'expiredPayAmt', 'produced_date', 'region_name', 'client_address', 'real_option_set', 'order_approved_name', 'code', 'cancelled_date', 'client_kind_name', 'has_payment_name', 'sagentdealer', 'cancelled_note', 'contract_type', 'user_name', 'user_kind', 'client_passport', 'action_name', 'prepayment_amount', 'paid_amount', 'paidinfofirstamount', 'paidinfolastamount', 'paidinfofirstdate', 'client_inn', 'paidinfolastdate', 'group_code', 'engine_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    row: [
      {
        id: 'send_faktura',
        label: 'send_faktura',
        permission: 'fi.send_faktura',
        onClick: (row) => console.log('send_faktura:', row.dealer_id),
      },
      {
        id: 'set_res_doc_faktura',
        label: 'set_res_doc_faktura',
        permission: 'fi.set_res_doc_faktura',
        onClick: (row) => console.log('set_res_doc_faktura:', row.dealer_id),
      },
      {
        id: 'restore',
        label: 'restore',
        permission: 'fi.restore',
        onClick: (row) => console.log('restore:', row.dealer_id),
      },
      {
        id: 'restore_archive',
        label: 'restore_archive',
        permission: 'fi.restore_archive',
        onClick: (row) => console.log('restore_archive:', row.dealer_id),
      },
      {
        id: 'send_sms_reminder',
        label: 'send_sms_reminder',
        permission: 'fi.send_sms_reminder',
        onClick: (row) => console.log('send_sms_reminder:', row.dealer_id),
      }
    ],
  },
};

export default orderHisListConfig;
