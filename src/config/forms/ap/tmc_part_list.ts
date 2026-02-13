/**
 * TmcPart List Configuration
 * 
 * @module ap
 * @form tmc_part_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_part_list.html
 * @generatedAt 2026-02-09T10:43:29.130Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcPart {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  barcode?: string;
  to_dealer_id?: number;
  to_dealer_name?: string;
  id_status_tmc?: string;
  utime?: string;
  retail_price?: string;
  total_retail_price?: string;
  fio?: string;
  name_rack?: string;
  code_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  id_store?: string;
  count_type?: string;
  wtime?: string;
  oem?: string;
  price?: string;
  tracking_destination?: string;
  dealer_price?: string;
  paid_per_item?: string;
  paid_status?: string;
  retail_nds?: string;
  retail_wtih_nds?: string;
  contract_code?: string;
  invoice?: string;
  orders_invoice?: string;
  dealer_name?: string;
  serial_number_second?: string;
  paid_state?: string;
  serial_number?: string;
  name_type?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcPartListConfig: GridSchema<TmcPart> = {
  name: 'tmc_part_list',
  queryPath: 'ap/tmc_part_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'oem', 
      label: 'Oem' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC',
      asHtml: true 
    },
    { 
      name: 'barcode', 
      label: 'Barcode' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'retail_price', 
      label: 'Retail Price' 
    },
    { 
      name: 'total_retail_price', 
      label: 'Total Retail Price' 
    },
    { 
      name: 'tracking_destination', 
      label: 'Tracking Destination' 
    },
    { 
      name: 'dealer_price', 
      label: 'Dealer Price' 
    },
    { 
      name: 'paid_per_item', 
      label: 'Paid Per Item' 
    },
    { 
      name: 'paid_status', 
      label: 'Paid Status',
      asHtml: true 
    },
    { 
      name: 'retail_nds', 
      label: 'Retail Nds' 
    },
    { 
      name: 'retail_wtih_nds', 
      label: 'Retail Wtih Nds' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'id', 
      label: 'Id' 
    },
    { 
      name: 'id_status_tmc', 
      label: 'Id Status Tmc' 
    },
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'orders_invoice', 
      label: 'Orders Invoice' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    }
  ],
  filters: [
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text',
      decorateWith: 'name_store' 
    },
    { 
      name: 'to_dealer_name', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'serial_number_second', 
      type: 'text',
      decorateWith: 'serial_number_second' 
    },
    { 
      name: 'paid_state', 
      type: 'text',
      decorateWith: 'paid_status' 
    },
    { 
      name: 'serial_number', 
      type: 'text',
      decorateWith: 'serial_number',
      extra: true 
    },
    { 
      name: 'contract_code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'barcode', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'orders_invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name_type', 
      type: 'text',
      decorateWith: 'name_type',
      extra: true 
    }
  ],
  searchFields: ['code_', 'barcode', 'to_dealer_name', 'invoice', 'name_rack', 'name_tmc', 'name_status', 'name_store', 'Name_type'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'barcode', 'to_dealer_id', 'to_dealer_name', 'id_status_tmc', 'utime', 'retail_price', 'total_retail_price', 'fio', 'name_rack', 'code_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'id_store', 'count_type', 'wtime'],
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
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'linkmovesd',
        label: 'linkmovesd',
        permission: 'fi.linkmovesd',
        onClick: (row) => console.log('linkmovesd:', row.id),
      },
      {
        id: 'linkmovedd',
        label: 'linkmovedd',
        permission: 'fi.linkmovedd',
        onClick: (row) => console.log('linkmovedd:', row.id),
      },
      {
        id: 'linkmoveds',
        label: 'linkmoveds',
        permission: 'fi.linkmoveds',
        onClick: (row) => console.log('linkmoveds:', row.id),
      },
      {
        id: 'updretailprice',
        label: 'updretailprice',
        permission: 'fi.updretailprice',
        onClick: (row) => console.log('updretailprice:', row.id),
      }
    ],
  },
};

export default tmcPartListConfig;
