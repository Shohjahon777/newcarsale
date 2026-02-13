/**
 * TmcDealerUser List Configuration
 * 
 * @module ap
 * @form tmc_dealer_user_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_dealer_user_list.html
 * @generatedAt 2026-02-09T10:43:29.095Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcDealerUser {
  dealer_id: number;
  name?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcDealerUserListConfig: GridSchema<TmcDealerUser> = {
  name: 'tmc_dealer_user_list',
  queryPath: 'ap/tmc_dealer_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 280,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name', 
      width: 160 
    },
    { 
      name: 'address', 
      label: 'Address', 
      width: 240 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number', 
      width: 120 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 160,
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'region_name', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name'],
  extraColumns: ['dealer_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.dealer_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.dealer_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.dealer_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.dealer_id),
      }
    ],
  },
};

export default tmcDealerUserListConfig;
