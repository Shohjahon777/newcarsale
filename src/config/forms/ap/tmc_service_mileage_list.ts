/**
 * TmcServiceMileage List Configuration
 * 
 * @module ap
 * @form tmc_service_mileage_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_service_mileage_list.html
 * @generatedAt 2026-02-09T10:43:29.143Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcServiceMileage {
  id: number;
  name?: string;
  note?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcServiceMileageListConfig: GridSchema<TmcServiceMileage> = {
  name: 'tmc_service_mileage_list',
  queryPath: 'ap/tmc_service_mileage_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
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
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'note'],
  requiredFields: ['id', 'name', 'note'],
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

export default tmcServiceMileageListConfig;
