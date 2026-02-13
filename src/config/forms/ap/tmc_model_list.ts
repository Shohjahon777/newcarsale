/**
 * TmcModel List Configuration
 * 
 * @module ap
 * @form tmc_model_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_model_list.html
 * @generatedAt 2026-02-09T10:43:29.111Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcModel {
  model_id: number;
  country?: string;
  name?: string;
  code?: string;
  state?: string;
  photo_sha?: string;
  pcode?: string;
  delivery_interval_one_client?: string;
  queue_percent?: string;
  waiting_percent?: string;
  archive_percent?: string;
  model_type?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcModelListConfig: GridSchema<TmcModel> = {
  name: 'tmc_model_list',
  queryPath: 'ap/tmc_model_list&table',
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
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    },
    { 
      name: 'country', 
      label: 'Country' 
    },
    { 
      name: 'delivery_interval_one_client', 
      label: 'Delivery Interval One Client' 
    },
    { 
      name: 'queue_percent', 
      label: 'Queue Percent' 
    },
    { 
      name: 'waiting_percent', 
      label: 'Waiting Percent' 
    },
    { 
      name: 'archive_percent', 
      label: 'Archive Percent' 
    }
  ],
  filters: [
    { 
      name: 'model_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['model_id', 'country', 'name', 'code', 'state', 'photo_sha', 'pcode', 'delivery_interval_one_client', 'queue_percent', 'waiting_percent', 'archive_percent', 'model_type'],
  extraColumns: ['model_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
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
        id: 'modifications',
        label: 'modifications',
        permission: 'fi.modifications',
        onClick: (row) => console.log('modifications:', row.model_id),
      },
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.model_id),
      },
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.model_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.model_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.model_id),
      }
    ],
  },
};

export default tmcModelListConfig;
