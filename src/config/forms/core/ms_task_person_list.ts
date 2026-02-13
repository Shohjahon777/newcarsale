/**
 * MsTaskPerson List Configuration
 * 
 * @module core
 * @form ms/task_person_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\ms\task_person_list.html
 * @generatedAt 2026-02-09T10:43:54.588Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MsTaskPerson {
  person_id: number;
  name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const msTaskPersonListConfig: GridSchema<MsTaskPerson> = {
  name: 'ms/task_person_list',
  queryPath: 'core/ms/task_person_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 920,
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'person_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['person_id', 'name'],
  extraColumns: ['person_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.person_id,
  actions: {
  },
};

export default msTaskPersonListConfig;
