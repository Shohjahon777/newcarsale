/**
 * MdDevPath List Configuration
 * 
 * @module core
 * @form md/dev/path_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\path_list.html
 * @generatedAt 2026-02-09T10:43:54.559Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevPath {
  path: number;
  code?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevPathListConfig: GridSchema<MdDevPath> = {
  name: 'md/dev/path_list',
  queryPath: 'core/md/dev/path_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'path', 
      label: 'Path' 
    }
  ],
  filters: [
    { 
      name: 'code', 
      type: 'equal' 
    },
    { 
      name: 'path', 
      type: 'text' 
    }
  ],
  searchFields: ['path', 'code'],
  requiredFields: ['path', 'code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.path,
  actions: {
  },
};

export default mdDevPathListConfig;
