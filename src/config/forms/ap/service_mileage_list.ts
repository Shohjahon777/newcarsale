/**
 * ServiceMileage List Configuration
 * 
 * @module ap
 * @form service_mileage_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\service_mileage_list.html
 * @generatedAt 2026-02-09T10:43:29.053Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ServiceMileage {
  id: number;
  name?: string;
  note?: string;
  name_uz?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const serviceMileageListConfig: GridSchema<ServiceMileage> = {
  name: 'service_mileage_list',
  queryPath: 'ap/service_mileage_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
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
  requiredFields: ['id', 'name', 'note', 'name_uz'],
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

export default serviceMileageListConfig;
