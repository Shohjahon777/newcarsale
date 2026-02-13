/**
 * Kpi3 List Configuration
 * 
 * @module ap
 * @form kpi3_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\kpi3_list.html
 * @generatedAt 2026-02-09T10:43:28.993Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Kpi3 {
  id: number;
  model_id?: number;
  ncount?: string;
  idmodification?: string;
  ddate?: string;
  iddealer?: string;
  smodel?: string;
  smodification?: string;
  sdealer?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const kpi3ListConfig: GridSchema<Kpi3> = {
  name: 'kpi3_list',
  queryPath: 'ap/kpi3_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Smodel' 
    },
    { 
      name: 'smodification', 
      label: 'Smodification' 
    },
    { 
      name: 'sdealer', 
      label: 'Sdealer' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    }
  ],
  filters: [
    { 
      name: 'smodification', 
      type: 'text' 
    },
    { 
      name: 'smodel', 
      type: 'text' 
    },
    { 
      name: 'sdealer', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sdealer', 'smodification', 'smodel'],
  requiredFields: ['id', 'model_id', 'ncount', 'idmodification', 'ddate', 'iddealer', 'smodel', 'smodification', 'sdealer'],
  extraColumns: ['id', 'model_id', 'idmodification', 'iddealer', 'ddate'],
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};

export default kpi3ListConfig;
