/**
 * MdDevProject List Configuration
 * 
 * @module core
 * @form md/dev/project_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\project_list.html
 * @generatedAt 2026-02-09T10:43:54.561Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevProject {
  project_code: number;
  project_name?: string;
  parent_code?: string;
  parent_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevProjectListConfig: GridSchema<MdDevProject> = {
  name: 'md/dev/project_list',
  queryPath: 'core/md/dev/project_list&table',
  columns: [
    { 
      name: 'project_code', 
      label: 'Project Code' 
    },
    { 
      name: 'project_name', 
      label: 'Project Name' 
    },
    { 
      name: 'parent_code', 
      label: 'Parent Code' 
    },
    { 
      name: 'parent_name', 
      label: 'Parent Name' 
    }
  ],
  filters: [
    { 
      name: 'project_code', 
      type: 'equal' 
    },
    { 
      name: 'project_name', 
      type: 'text' 
    },
    { 
      name: 'parent_code', 
      type: 'equal' 
    },
    { 
      name: 'parent_name', 
      type: 'text' 
    }
  ],
  searchFields: ['project_name'],
  requiredFields: ['project_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.project_code,
  actions: {
  },
};

export default mdDevProjectListConfig;
