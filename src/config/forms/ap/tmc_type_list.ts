/**
 * TmcType List Configuration
 * 
 * @module ap
 * @form tmc_type_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_type_list.html
 * @generatedAt 2026-02-09T10:43:29.164Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcType {
  id: number;
  name_?: string;
  state?: string;
  state_site?: string;
  photo_sha?: string;
  state_name?: string;
  state_site_name?: string;
  state__site_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcTypeListConfig: GridSchema<TmcType> = {
  name: 'tmc_type_list',
  queryPath: 'ap/tmc_type_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'state_site_name', 
      label: 'State Site Name' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'state_site', 
      type: 'text',
      decorateWith: 'state__site_name' 
    }
  ],
  searchFields: ['name_'],
  requiredFields: ['id', 'name_', 'state', 'state_site', 'photo_sha'],
  extraColumns: ['id'],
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
  },
};

export default tmcTypeListConfig;
