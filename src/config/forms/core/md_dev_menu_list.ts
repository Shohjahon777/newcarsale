/**
 * MdDevMenu List Configuration
 * 
 * @module core
 * @form md/dev/menu_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\menu_list.html
 * @generatedAt 2026-02-09T10:43:54.556Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevMenu {
  project_code: number;
  menu_id?: number;
  parent_id?: number;
  name?: string;
  order_no?: string;
  menu_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevMenuListConfig: GridSchema<MdDevMenu> = {
  name: 'md/dev/menu_list',
  queryPath: 'core/md/dev/menu_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'menu_name', 
      label: 'Menu Name' 
    },
    { 
      name: 'order_no', 
      label: 'Order No' 
    }
  ],
  filters: [
    { 
      name: 'menu_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'menu_name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'menu_name'],
  requiredFields: ['project_code', 'menu_id', 'parent_id', 'name', 'order_no'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.project_code,
  actions: {
  },
};

export default mdDevMenuListConfig;
