/**
 * ServiceDirector List Configuration
 * 
 * @module ap
 * @form service_director_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\service_director_list.html
 * @generatedAt 2026-02-09T10:43:29.052Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ServiceDirector {
  id: number;
  name?: string;
  dealer_name?: string;
  dealer_id?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const serviceDirectorListConfig: GridSchema<ServiceDirector> = {
  name: 'service_director_list',
  queryPath: 'ap/service_director_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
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
  searchFields: ['name', 'dealer_name'],
  requiredFields: ['id', 'name', 'dealer_name', 'dealer_id'],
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

export default serviceDirectorListConfig;
