/**
 * Distribution List Configuration
 * 
 * @module ap
 * @form distribution_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\distribution_list.html
 * @generatedAt 2026-02-09T10:43:28.979Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Distribution {
  distribution_id: number;
  reg_date?: string;
  reg_num?: string;
  car_count?: number;
  warehouse_name?: string;
  dealer_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const distributionListConfig: GridSchema<Distribution> = {
  name: 'distribution_list',
  queryPath: 'ap/distribution_list&table',
  columns: [
    { 
      name: 'reg_date', 
      label: 'Reg Date' 
    },
    { 
      name: 'reg_num', 
      label: 'Reg Num' 
    },
    { 
      name: 'warehouse_name', 
      label: 'Warehouse Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'car_count', 
      label: 'Car Count' 
    }
  ],
  filters: [
    { 
      name: 'reg_date', 
      type: 'text' 
    },
    { 
      name: 'reg_num', 
      type: 'equal' 
    },
    { 
      name: 'warehouse_name', 
      type: 'text' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    }
  ],
  searchFields: ['reg_num', 'warehouse_name', 'dealer_name'],
  requiredFields: ['distribution_id', 'reg_date', 'reg_num', 'car_count'],
  extraColumns: ['distribution_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.distribution_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.distribution_id),
      },
      {
        id: 'report_raz',
        label: 'report_raz',
        permission: 'fi.report_raz',
        onClick: (row) => console.log('report_raz:', row.distribution_id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.distribution_id),
      }
    ],
  },
};

export default distributionListConfig;
