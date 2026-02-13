/**
 * MovementDd List Configuration
 * 
 * @module ap
 * @form movement_dd_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\movement_dd_list.html
 * @generatedAt 2026-02-09T10:43:29.012Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MovementDd {
  id: number;
  idfilial?: string;
  idfrom?: string;
  idto?: string;
  sregcode?: string;
  sfrom?: string;
  sto?: string;
  scount?: string;
  dreg?: string;
  vin_codes?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const movementDdListConfig: GridSchema<MovementDd> = {
  name: 'movement_dd_list',
  queryPath: 'ap/movement_dd_list&table',
  columns: [
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'scount', 
      label: 'Scount' 
    }
  ],
  filters: [
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['dreg', 'sregcode', 'sfrom', 'sto', 'vin_codes'],
  requiredFields: ['id', 'idfilial', 'idfrom', 'idto', 'sregcode', 'sfrom', 'sto', 'scount', 'dreg'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      },
      {
        id: 'report_otv',
        label: 'report_otv',
        permission: 'fi.report_otv',
        onClick: (row) => console.log('report_otv:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      }
    ],
  },
};

export default movementDdListConfig;
