/**
 * Placement List Configuration
 * 
 * @module prt
 * @form placement_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\prt\placement_list.html
 * @generatedAt 2026-02-09T10:44:11.806Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Placement {
  id: number;
  scode?: string;
  sname?: string;
  placementtype_hl?: string;
  idplacementtype?: string;
  snametree?: string;
  spath?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const placementListConfig: GridSchema<Placement> = {
  name: 'placement_list',
  queryPath: 'prt/placement_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'snametree', 
      label: 'Snametree' 
    },
    { 
      name: 'spath', 
      label: 'Spath' 
    },
    { 
      name: 'placementtype_hl', 
      label: 'Placementtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idplacementtype', 
      type: 'text',
      decorateWith: 'placementtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'placementtype_hl', 'idplacementtype'],
  extraColumns: ['id', 'idplacementtype'],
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
    row: [
      {
        id: 'view_print',
        label: 'view_print',
        permission: 'fi.view_print',
        onClick: (row) => console.log('view_print:', row.id),
      },
      {
        id: 'view_group_contract',
        label: 'view_group_contract',
        permission: 'fi.view_group_contract',
        onClick: (row) => console.log('view_group_contract:', row.id),
      },
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      },
      {
        id: 'add_child',
        label: 'add_child',
        permission: 'fi.add_child',
        onClick: (row) => console.log('add_child:', row.id),
      }
    ],
  },
};

export default placementListConfig;
