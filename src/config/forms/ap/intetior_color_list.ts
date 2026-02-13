/**
 * IntetiorColor List Configuration
 * 
 * @module ap
 * @form intetior_color_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\intetior_color_list.html
 * @generatedAt 2026-02-09T10:43:28.987Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface IntetiorColor {
  color_id: number;
  name?: string;
  hex_value?: number;
  code?: string;
  state?: string;
  note?: string;
  pcode?: string;
  color?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const intetiorColorListConfig: GridSchema<IntetiorColor> = {
  name: 'intetior_color_list',
  queryPath: 'ap/intetior_color_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'hex_value', 
      type: 'text',
      decorateWith: 'color' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['color_id', 'name', 'hex_value', 'code', 'state', 'note', 'pcode'],
  extraColumns: ['color_id', 'hex_value'],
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.color_id),
      }
    ],
  },
};

export default intetiorColorListConfig;
