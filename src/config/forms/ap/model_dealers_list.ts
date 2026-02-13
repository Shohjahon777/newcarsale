/**
 * ModelDealers List Configuration
 * 
 * @module ap
 * @form model_dealers_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\model_dealers_list.html
 * @generatedAt 2026-02-09T10:43:29.004Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ModelDealers {
  dealer_id: number;
  name?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state?: string;
  state_name?: string;
  fax?: string;
  note?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const modelDealersListConfig: GridSchema<ModelDealers> = {
  name: 'model_dealers_list',
  queryPath: 'ap/model_dealers_list&table',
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
      type: 'text',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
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

export default modelDealersListConfig;
