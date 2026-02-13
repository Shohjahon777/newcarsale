/**
 * TmcCmr List Configuration
 * 
 * @module ap
 * @form tmc_cmr_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_cmr_list.html
 * @generatedAt 2026-02-09T10:43:29.081Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcCmr {
  id: number;
  number_cmr?: string;
  date_cmr?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcCmrListConfig: GridSchema<TmcCmr> = {
  name: 'tmc_cmr_list',
  queryPath: 'ap/tmc_cmr_list&table',
  columns: [
    { 
      name: 'number_cmr', 
      label: 'Number Cmr' 
    },
    { 
      name: 'date_cmr', 
      label: 'Date Cmr' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'number_cmr', 
      type: 'text' 
    },
    { 
      name: 'date_cmr', 
      type: 'text' 
    }
  ],
  searchFields: ['number_cmr'],
  requiredFields: ['id', 'number_cmr', 'date_cmr'],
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

export default tmcCmrListConfig;
