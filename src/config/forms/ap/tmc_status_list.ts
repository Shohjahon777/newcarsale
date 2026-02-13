/**
 * TmcStatus List Configuration
 * 
 * @module ap
 * @form tmc_status_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_status_list.html
 * @generatedAt 2026-02-09T10:43:29.162Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcStatus {
  id: number;
  name_?: string;
  note?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcStatusListConfig: GridSchema<TmcStatus> = {
  name: 'tmc_status_list',
  queryPath: 'ap/tmc_status_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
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
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note'],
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

export default tmcStatusListConfig;
