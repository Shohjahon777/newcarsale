/**
 * TmcModificationColor List Configuration
 * 
 * @module ap
 * @form tmc_modification_color_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_modification_color_list.html
 * @generatedAt 2026-02-09T10:43:29.112Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcModificationColor {
  color_id: number;
  color_name?: string;
  hex_value?: number;
  state?: string;
  note?: string;
  photo_sha?: string;
  color?: string;
  code?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcModificationColorListConfig: GridSchema<TmcModificationColor> = {
  name: 'tmc_modification_color_list',
  queryPath: 'ap/tmc_modification_color_list&table',
  columns: [
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['color_name'],
  requiredFields: ['color_id', 'color_name', 'hex_value', 'state', 'note', 'photo_sha'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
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
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.color_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.color_id),
      }
    ],
  },
};

export default tmcModificationColorListConfig;
