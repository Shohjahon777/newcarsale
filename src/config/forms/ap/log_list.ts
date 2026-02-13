/**
 * Log List Configuration
 * 
 * @module ap
 * @form log_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\log_list.html
 * @generatedAt 2026-02-09T10:43:29.000Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Log {
  log_id: number;
  code?: string;
  name?: string;
  status_name?: string;
  created_on?: string;
  status?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const logListConfig: GridSchema<Log> = {
  name: 'log_list',
  queryPath: 'ap/log_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'status_name', 
      label: 'Status Name' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    }
  ],
  filters: [
    { 
      name: 'log_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'status', 
      type: 'text',
      decorateWith: 'status_name' 
    },
    { 
      name: 'created_on', 
      type: 'text' 
    }
  ],
  searchFields: ['code', 'name'],
  requiredFields: ['log_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.log_id,
  actions: {
  },
};

export default logListConfig;
