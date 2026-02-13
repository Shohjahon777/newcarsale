/**
 * TmcParts List Configuration
 * 
 * @module ap
 * @form tmc_parts_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_parts_list.html
 * @generatedAt 2026-02-09T10:43:29.128Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcParts {
  id: number;
  name_?: string;
  code_?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcPartsListConfig: GridSchema<TmcParts> = {
  name: 'tmc_parts_list',
  queryPath: 'ap/tmc_parts_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'name_', 
      label: 'Name ' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['id', 'name_'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.id),
      }
    ],
  },
};

export default tmcPartsListConfig;
