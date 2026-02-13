/**
 * MdDevRoute List Configuration
 * 
 * @module core
 * @form md/dev/route_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\route_list.html
 * @generatedAt 2026-02-09T10:43:54.563Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevRoute {
  uri: number;
  action_name?: string;
  access_type_name?: string;
  access_type?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevRouteListConfig: GridSchema<MdDevRoute> = {
  name: 'md/dev/route_list',
  queryPath: 'core/md/dev/route_list&table',
  columns: [
    { 
      name: 'uri', 
      label: 'Uri' 
    },
    { 
      name: 'action_name', 
      label: 'Action Name' 
    },
    { 
      name: 'access_type_name', 
      label: 'Access Type Name' 
    }
  ],
  filters: [
    { 
      name: 'uri', 
      type: 'text' 
    },
    { 
      name: 'action_name', 
      type: 'text' 
    },
    { 
      name: 'access_type', 
      type: 'text',
      decorateWith: 'access_type_name' 
    }
  ],
  searchFields: ['uri', 'action_name'],
  requiredFields: ['uri'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.uri,
  actions: {
  },
};

export default mdDevRouteListConfig;
