/**
 * Gepix List Configuration
 * 
 * @module ap
 * @form gepix_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\gepix_list.html
 * @generatedAt 2026-02-09T10:43:28.985Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Gepix {
  vin_code: number;
  state?: string;
  contract_code?: string;
  dealer_id?: number;
  arrived?: string;
  to_dealer_id?: number;
  warehouse_id?: number;
  movement_date?: string;
  option_set_kor?: string;
  invoice_name?: string;
  engine_code?: string;
  invoice_date?: string;
  cargo_name?: string;
  cargo_date?: string;
  dlastmovementbegin?: string;
  dlastmovementend?: string;
  smoving?: string;
  model_id?: number;
  sFinishDest?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_name?: string;
  dealer_name?: string;
  warehouse_name?: string;
  option_set?: string;
  price?: string;
  location_name?: string;
  price_wholesale?: string;
  store?: string;
  option_all?: string;
  market?: string;
  produced_date?: string;
  option_set_name?: string;
  arrived_name?: string;
  modification_id?: number;
  color_id?: number;
  option_set_id?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const gepixListConfig: GridSchema<Gepix> = {
  name: 'gepix_list',
  queryPath: 'ap/gepix_list&table',
  columns: [
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'model_id', 
      label: 'Model Id' 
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
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'warehouse_name', 
      label: 'Warehouse Name' 
    },
    { 
      name: 'movement_date', 
      label: 'Movement Date' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'option_set_kor', 
      label: 'Option Set Kor' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'invoice_name', 
      label: 'Invoice Name' 
    },
    { 
      name: 'invoice_date', 
      label: 'Invoice Date' 
    },
    { 
      name: 'cargo_name', 
      label: 'Cargo Name' 
    },
    { 
      name: 'cargo_date', 
      label: 'Cargo Date' 
    },
    { 
      name: 'location_name', 
      label: 'Location Name' 
    },
    { 
      name: 'dlastmovementbegin', 
      label: 'Dlastmovementbegin' 
    },
    { 
      name: 'dlastmovementend', 
      label: 'Dlastmovementend' 
    },
    { 
      name: 'smoving', 
      label: 'Smoving' 
    },
    { 
      name: 'price_wholesale', 
      label: 'Price Wholesale' 
    },
    { 
      name: 'store', 
      label: 'Store' 
    },
    { 
      name: 'option_all', 
      label: 'Option All' 
    },
    { 
      name: 'market', 
      label: 'Market' 
    },
    { 
      name: 'sFinishDest', 
      label: 'SFinishDest' 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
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
      name: 'option_set_id', 
      type: 'text',
      decorateWith: 'option_set_name',
      extra: true 
    },
    { 
      name: 'arrived', 
      type: 'text',
      decorateWith: 'arrived_name' 
    },
    { 
      name: 'warehouse_id', 
      type: 'text',
      decorateWith: 'warehouse_name',
      extra: true 
    },
    { 
      name: 'movement_date', 
      type: 'text' 
    },
    { 
      name: 'price', 
      type: 'text' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    },
    { 
      name: 'dlastmovementbegin', 
      type: 'text' 
    },
    { 
      name: 'dlastmovementend', 
      type: 'text' 
    }
  ],
  searchFields: ['vin_code', 'model_name', 'modification_name', 'color_name', 'warehouse_name'],
  requiredFields: ['vin_code', 'state', 'contract_code', 'dealer_id', 'arrived', 'to_dealer_id', 'warehouse_id', 'movement_date', 'option_set_kor', 'invoice_name', 'engine_code', 'invoice_date', 'cargo_name', 'cargo_date', 'dlastmovementbegin', 'dlastmovementend', 'smoving', 'model_id', 'sFinishDest'],
  extraColumns: ['contract_code', 'produced_date', 'option_set_name', 'engine_code', 'arrived_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.vin_code,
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
        id: 'files',
        label: 'files',
        permission: 'fi.files',
        onClick: (row) => console.log('files:', row.vin_code),
      },
      {
        id: 'from_stale_to_cancel',
        label: 'from_stale_to_cancel',
        permission: 'fi.from_stale_to_cancel',
        onClick: (row) => console.log('from_stale_to_cancel:', row.vin_code),
      },
      {
        id: 'for_promotion',
        label: 'for_promotion',
        permission: 'fi.for_promotion',
        onClick: (row) => console.log('for_promotion:', row.vin_code),
      },
      {
        id: 'for_testdrive',
        label: 'for_testdrive',
        permission: 'fi.for_testdrive',
        onClick: (row) => console.log('for_testdrive:', row.vin_code),
      },
      {
        id: 'for_decommissioned',
        label: 'for_decommissioned',
        permission: 'fi.for_decommissioned',
        onClick: (row) => console.log('for_decommissioned:', row.vin_code),
      }
    ],
  },
};

export default gepixListConfig;
