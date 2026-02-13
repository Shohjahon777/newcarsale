/**
 * TmcMovingDs List Configuration
 * 
 * @module ap
 * @form tmc_moving_ds_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_moving_ds_list.html
 * @generatedAt 2026-02-09T10:43:29.119Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcMovingDs {
  id: number;
  name_status?: string;
  from_dealer_name?: string;
  from_dealer_address?: string;
  to_store_name?: string;
  to_store_address?: string;
  wtime?: string;
  utime?: string;
  code_moving?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcMovingDsListConfig: GridSchema<TmcMovingDs> = {
  name: 'tmc_moving_ds_list',
  queryPath: 'ap/tmc_moving_ds_list&table',
  columns: [
    { 
      name: 'code_moving', 
      label: 'Code Moving' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'from_dealer_name', 
      label: 'From Dealer Name' 
    },
    { 
      name: 'from_dealer_address', 
      label: 'From Dealer Address' 
    },
    { 
      name: 'to_store_name', 
      label: 'To Store Name' 
    },
    { 
      name: 'to_store_address', 
      label: 'To Store Address' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'code_moving', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'from_dealer_name', 
      type: 'text',
      decorateWith: 'from_dealer_name' 
    },
    { 
      name: 'to_store_name', 
      type: 'text' 
    }
  ],
  searchFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_store_name', 'to_store_address'],
  requiredFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_store_name', 'to_store_address', 'wtime', 'utime'],
  extraColumns: ['id'],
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
        id: 'referencetmcmovin',
        label: 'referencetmcmovin',
        permission: 'fi.referencetmcmovin',
        onClick: (row) => console.log('referencetmcmovin:', row.id),
      },
      {
        id: 'acceptmoving',
        label: 'acceptmoving',
        permission: 'fi.acceptmoving',
        onClick: (row) => console.log('acceptmoving:', row.id),
      },
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'faktura',
        label: 'faktura',
        permission: 'fi.faktura',
        onClick: (row) => console.log('faktura:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      }
    ],
  },
};

export default tmcMovingDsListConfig;
