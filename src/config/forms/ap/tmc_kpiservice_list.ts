/**
 * TmcKpiservice List Configuration
 * 
 * @module ap
 * @form tmc_kpiservice_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_kpiservice_list.html
 * @generatedAt 2026-02-09T10:43:29.102Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcKpiservice {
  id: number;
  sUser?: string;
  ncountr?: string;
  ncount?: string;
  ddate?: string;
  name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcKpiserviceListConfig: GridSchema<TmcKpiservice> = {
  name: 'tmc_kpiservice_list',
  queryPath: 'ap/tmc_kpiservice_list&table',
  columns: [
    { 
      name: 'sUser', 
      label: 'SUser' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    },
    { 
      name: 'ncountr', 
      label: 'Ncountr' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['id'],
  requiredFields: ['id', 'sUser', 'ncountr', 'ncount', 'ddate'],
  extraColumns: ['id', 'ddate'],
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

export default tmcKpiserviceListConfig;
