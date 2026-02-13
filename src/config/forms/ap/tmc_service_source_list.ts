/**
 * TmcServiceSource List Configuration
 * 
 * @module ap
 * @form tmc_service_source_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_service_source_list.html
 * @generatedAt 2026-02-09T10:43:29.149Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcServiceSource {
  id: number;
  name_?: string;
  note?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcServiceSourceListConfig: GridSchema<TmcServiceSource> = {
  name: 'tmc_service_source_list',
  queryPath: 'ap/tmc_service_source_list&table',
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

export default tmcServiceSourceListConfig;
