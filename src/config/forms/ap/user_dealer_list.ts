/**
 * UserDealer List Configuration
 * 
 * @module ap
 * @form user_dealer_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\user_dealer_list.html
 * @generatedAt 2026-02-09T10:43:29.169Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface UserDealer {
  dealer_id: number;
  name?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
  fax?: string;
  note?: string;
  region_id?: number;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const userDealerListConfig: GridSchema<UserDealer> = {
  name: 'user_dealer_list',
  queryPath: 'ap/user_dealer_list&table',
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
  requiredFields: ['dealer_id', 'name'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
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

export default userDealerListConfig;
