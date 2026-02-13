/**
 * TmcMovingDd List Configuration
 * 
 * @module ap
 * @form tmc_moving_dd_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_moving_dd_list.html
 * @generatedAt 2026-02-09T10:43:29.117Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcMovingDd {
  id: number;
  name_status?: string;
  from_dealer_name?: string;
  from_dealer_address?: string;
  to_dealer_name?: string;
  to_dealer_address?: string;
  wtime?: string;
  utime?: string;
  code_moving?: string;
  contract?: string;
  invoice?: string;
  date_invoice?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcMovingDdListConfig: GridSchema<TmcMovingDd> = {
  name: 'tmc_moving_dd_list',
  queryPath: 'ap/tmc_moving_dd_list&table',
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
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'to_dealer_address', 
      label: 'To Dealer Address' 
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
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'contract', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    },
    { 
      name: 'date_invoice', 
      type: 'text' 
    }
  ],
  searchFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_dealer_name', 'to_dealer_address'],
  requiredFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_dealer_name', 'to_dealer_address', 'wtime', 'utime'],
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

export default tmcMovingDdListConfig;
