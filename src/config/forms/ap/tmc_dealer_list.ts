/**
 * TmcDealer List Configuration
 * 
 * @module ap
 * @form tmc_dealer_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_dealer_list.html
 * @generatedAt 2026-02-09T10:43:29.094Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcDealer {
  dealer_id: number;
  name?: string;
  name_uz?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  rating?: string;
  state_name?: string;
  fax?: string;
  note?: string;
  region_id?: number;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcDealerListConfig: GridSchema<TmcDealer> = {
  name: 'tmc_dealer_list',
  queryPath: 'ap/tmc_dealer_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'rating', 
      label: 'Rating',
      sortBy: 'rating_value',
      asHtml: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name', 'name_uz'],
  extraColumns: ['address', 'fax', 'note'],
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
        id: 'faktura_on',
        label: 'faktura_on',
        permission: 'fi.faktura_on',
        onClick: (row) => console.log('faktura_on:', row.dealer_id),
      },
      {
        id: 'faktura_off',
        label: 'faktura_off',
        permission: 'fi.faktura_off',
        onClick: (row) => console.log('faktura_off:', row.dealer_id),
      },
      {
        id: 'add_model',
        label: 'add_model',
        permission: 'fi.add_model',
        onClick: (row) => console.log('add_model:', row.dealer_id),
      },
      {
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.dealer_id),
      },
      {
        id: 'bind_actions',
        label: 'bind_actions',
        permission: 'fi.bind_actions',
        onClick: (row) => console.log('bind_actions:', row.dealer_id),
      }
    ],
  },
};

export default tmcDealerListConfig;
