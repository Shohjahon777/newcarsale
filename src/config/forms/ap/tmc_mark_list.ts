/**
 * TmcMark List Configuration
 * 
 * @module ap
 * @form tmc_mark_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_mark_list.html
 * @generatedAt 2026-02-09T10:43:29.106Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcMark {
  id: number;
  name_?: string;
  state?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcMarkListConfig: GridSchema<TmcMark> = {
  name: 'tmc_mark_list',
  queryPath: 'ap/tmc_mark_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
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
    }
  ],
  searchFields: ['name_'],
  requiredFields: ['id', 'name_', 'state'],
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

export default tmcMarkListConfig;
