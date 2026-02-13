/**
 * DopDog List Configuration
 * 
 * @module ap
 * @form dop_dog_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\dop_dog_list.html
 * @generatedAt 2026-02-09T10:43:28.981Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface DopDog {
  sub_contract_id: number;
  sub_contract_code?: string;
  sub_contract_generated?: string;
  contract_code?: string;
  hold?: string;
  producing_date?: string;
  order_id?: number;
  model_id?: number;
  modification_id?: number;
  color_id?: number;
  dealer_name?: string;
  sub_contract_date?: string;
  old_modification_name?: string;
  old_color_name?: string;
  new_modification_name?: string;
  new_color_name?: string;
  order_date?: string;
  name_user?: string;
  sub_contract_code_n?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const dopDogListConfig: GridSchema<DopDog> = {
  name: 'dop_dog_list',
  queryPath: 'ap/dop_dog_list&table',
  columns: [
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'hold', 
      label: 'Hold' 
    },
    { 
      name: 'producing_date', 
      label: 'Producing Date' 
    },
    { 
      name: 'sub_contract_code', 
      label: 'Sub Contract Code' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'sub_contract_date', 
      label: 'Sub Contract Date' 
    },
    { 
      name: 'old_modification_name', 
      label: 'Old Modification Name' 
    },
    { 
      name: 'old_color_name', 
      label: 'Old Color Name' 
    },
    { 
      name: 'new_modification_name', 
      label: 'New Modification Name' 
    },
    { 
      name: 'new_color_name', 
      label: 'New Color Name' 
    },
    { 
      name: 'order_date', 
      label: 'Order Date' 
    },
    { 
      name: 'name_user', 
      label: 'Name User' 
    }
  ],
  filters: [
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'sub_contract_code', 
      type: 'text',
      decorateWith: 'sub_contract_code_n' 
    }
  ],
  searchFields: ['sub_contract_code', 'contract_code'],
  requiredFields: ['sub_contract_id', 'sub_contract_code', 'sub_contract_generated', 'contract_code', 'hold', 'producing_date', 'order_id', 'model_id', 'modification_id', 'color_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  getRowId: (row) => row.sub_contract_id,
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
        onClick: (row) => console.log('select_color:', row.sub_contract_id),
      },
      {
        id: 'view_group_contract',
        label: 'view_group_contract',
        permission: 'fi.view_group_contract',
        onClick: (row) => console.log('view_group_contract:', row.sub_contract_id),
      },
      {
        id: 'cancel_order',
        label: 'cancel_order',
        permission: 'fi.cancel_order',
        onClick: (row) => console.log('cancel_order:', row.sub_contract_id),
      },
      {
        id: 'car_change',
        label: 'car_change',
        permission: 'fi.car_change',
        onClick: (row) => console.log('car_change:', row.sub_contract_id),
      },
      {
        id: 'get_car_change',
        label: 'get_car_change',
        permission: 'fi.get_car_change',
        onClick: (row) => console.log('get_car_change:', row.sub_contract_id),
      }
    ],
  },
};

export default dopDogListConfig;
