/**
 * TmcGtd List Configuration
 * 
 * @module ap
 * @form tmc_gtd_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_gtd_list.html
 * @generatedAt 2026-02-09T10:43:29.098Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcGtd {
  id: number;
  gtd?: string;
  date_gtd?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcGtdListConfig: GridSchema<TmcGtd> = {
  name: 'tmc_gtd_list',
  queryPath: 'ap/tmc_gtd_list&table',
  columns: [
    { 
      name: 'gtd', 
      label: 'Gtd' 
    },
    { 
      name: 'date_gtd', 
      label: 'Date Gtd' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'gtd', 
      type: 'text' 
    },
    { 
      name: 'date_gtd', 
      type: 'text' 
    }
  ],
  searchFields: ['gtd'],
  requiredFields: ['id', 'gtd', 'date_gtd'],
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

export default tmcGtdListConfig;
