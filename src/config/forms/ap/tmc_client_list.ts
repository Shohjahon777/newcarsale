/**
 * TmcClient List Configuration
 * 
 * @module ap
 * @form tmc_client_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_client_list.html
 * @generatedAt 2026-02-09T10:43:29.079Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcClient {
  client_id: number;
  name?: string;
  phone_number?: string;
  email?: string;
  birthday?: string;
  region_name?: string;
  client_idbirthday?: string;
  region_id?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcClientListConfig: GridSchema<TmcClient> = {
  name: 'tmc_client_list',
  queryPath: 'ap/tmc_client_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'email', 
      label: 'Email' 
    },
    { 
      name: 'birthday', 
      label: 'Birthday' 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    }
  ],
  filters: [
    { 
      name: 'client_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'email', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'phone_number'],
  requiredFields: ['client_id', 'name'],
  extraColumns: ['client_idbirthday', 'email', 'region_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_id,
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
        id: 'deleteOne',
        label: 'deleteOne',
        permission: 'fi.deleteOne',
        onClick: (row) => console.log('deleteOne:', row.client_id),
      },
      {
        id: 'reference_audit',
        label: 'reference_audit',
        permission: 'fi.reference_audit',
        onClick: (row) => console.log('reference_audit:', row.client_id),
      },
      {
        id: 'natural_audit',
        label: 'natural_audit',
        permission: 'fi.natural_audit',
        onClick: (row) => console.log('natural_audit:', row.client_id),
      }
    ],
  },
};

export default tmcClientListConfig;
