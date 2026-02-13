/**
 * MdRegion List Configuration
 * 
 * @module core
 * @form md/region_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\region_list.html
 * @generatedAt 2026-02-09T10:43:54.573Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdRegion {
  region_id: number;
  name?: string;
  region_kind?: string;
  parent_id?: number;
  state?: string;
  latlng?: string;
  state_name?: string;
  count?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdRegionListConfig: GridSchema<MdRegion> = {
  name: 'md/region_list',
  queryPath: 'core/md/region_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'count', 
      label: 'Count' 
    }
  ],
  filters: [
    { 
      name: 'region_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['region_id', 'name'],
  requiredFields: ['region_id', 'name', 'region_kind', 'parent_id', 'state', 'latlng'],
  extraColumns: ['region_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.region_id,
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
        id: 'child',
        label: 'child',
        permission: 'fi.child',
        onClick: (row) => console.log('child:', row.region_id),
      },
      {
        id: 'select',
        label: 'select',
        permission: 'fi.select',
        onClick: (row) => console.log('select:', row.region_id),
      }
    ],
  },
};

export default mdRegionListConfig;
