/**
 * TmcMasters List Configuration
 * 
 * @module ap
 * @form tmc_masters_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_masters_list.html
 * @generatedAt 2026-02-09T10:43:29.108Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcMasters {
  name: number;
  name_uz?: string;
  phone?: string;
  login?: string;
  id?: string;
  photo_sha?: string;
  experience?: string;
  specialization_ru?: string;
  specialization?: string;
  response_time?: string;
  address?: string;
  address_uz?: string;
  installation_count?: number;
  statisfied_clients?: string;
  lat_lng?: string;
  state_name?: string;
  state?: string;
  region_id?: number;
  region_name?: string;
  name_ru?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcMastersListConfig: GridSchema<TmcMasters> = {
  name: 'tmc_masters_list',
  queryPath: 'ap/tmc_masters_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz', 
      width: 160 
    },
    { 
      name: 'phone', 
      label: 'Phone', 
      width: 120 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 120,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name', 
      width: 120 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 80,
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'name_uz', 
      type: 'text' 
    },
    { 
      name: 'phone', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'name_uz', 'phone', 'login'],
  requiredFields: ['name', 'name_uz', 'phone', 'login', 'id', 'photo_sha', 'experience', 'specialization_ru', 'specialization', 'response_time', 'address', 'address_uz', 'installation_count', 'statisfied_clients', 'lat_lng', 'state_name', 'state', 'region_id', 'region_name'],
  extraColumns: ['id', 'login', 'experience', 'specialization_ru', 'specialization', 'response_time', 'state_name', 'installation_count', 'statisfied_clients', 'photo_sha'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.name,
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
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.name),
      },
      {
        id: 'master_photos',
        label: 'master_photos',
        permission: 'fi.master_photos',
        onClick: (row) => console.log('master_photos:', row.name),
      },
      {
        id: 'link',
        label: 'link',
        permission: 'fi.link',
        onClick: (row) => console.log('link:', row.name),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.name),
      }
    ],
  },
};

export default tmcMastersListConfig;
