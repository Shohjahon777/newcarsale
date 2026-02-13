/**
 * Color List Configuration
 *
 * @module ap
 * @form color_list
 * @pageType list
 * Uses EnterpriseGrid - aligned with API fields (hex_value, note, pcode, mycar_color)
 */

import React from 'react';
import type { GridSchema } from '@/types';
import { renderStatusBadge, renderColorSwatch } from '../shared';

// ============================================================================
// Entity Interface (matches API / validations/color.ts)
// ============================================================================

export interface Color {
  color_id: number;
  code: string;
  name: string;
  hex_value?: string;
  hex_code?: string; // Legacy alias
  state: string;
  state_name?: string;
  note?: string | null;
  pcode?: string;
  mycar_color?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const colorListConfig: GridSchema<Color> = {
  name: 'color_list',
  queryPath: 'ap/color_list&table',
  columns: [
    {
      name: 'name',
      label: 'Название',
      width: 150,
      sortable: true,
      searchable: true,
    },
    {
      name: 'hex_value',
      label: 'HEX',
      width: 120,
      render: (row) => renderColorSwatch(row, row.hex_value),
    },
    {
      name: 'code',
      label: 'Код',
      width: 80,
      sortable: true,
      searchable: true,
    },
    {
      name: 'note',
      label: 'Примечание',
      width: 150,
    },
    {
      name: 'state_name',
      label: 'Статус',
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
    {
      name: 'pcode',
      label: 'Приоритет',
      width: 90,
    },
  ],
  filters: [
    { name: 'color_id', type: 'equal', extra: true },
    { name: 'code', type: 'text' },
    { name: 'name', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['color_id', 'code', 'name'],
  extraColumns: ['color_id'],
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
  },
};

export default colorListConfig;
