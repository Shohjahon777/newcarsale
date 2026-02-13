/**
 * TmcUserDealer List Configuration
 * 
 * @module ap
 * @form tmc_user_dealer_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_user_dealer_list.html
 * @generatedAt 2026-02-09T10:43:29.166Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcUserDealer {
  user_id: number;
  name?: string;
  login?: string;
  manager_name?: string;
  gender_name?: string;
  state_name?: string;
  manager_id?: number;
  role_ids?: string;
  role_names?: string;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcUserDealerListConfig: GridSchema<TmcUserDealer> = {
  name: 'tmc_user_dealer_list',
  queryPath: 'ap/tmc_user_dealer_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 280,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name', 
      width: 240 
    },
    { 
      name: 'gender_name', 
      label: 'Gender Name', 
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
      name: 'user_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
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
        onClick: (row) => console.log('attach:', row.user_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.user_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      }
    ],
  },
};

export default tmcUserDealerListConfig;
