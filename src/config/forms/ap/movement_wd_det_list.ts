/**
 * MovementWdDet List Configuration
 * 
 * @module ap
 * @form movement_wd_det_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\movement_wd_det_list.html
 * @generatedAt 2026-02-09T10:43:29.019Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MovementWdDet {
  id: number;
  idfrom?: string;
  idto?: string;
  state?: string;
  state_name?: string;
  dreg?: string;
  sregcode?: string;
  sfrom?: string;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_sap?: string;
  idmovement?: string;
  sto?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const movementWdDetListConfig: GridSchema<MovementWdDet> = {
  name: 'movement_wd_det_list',
  queryPath: 'ap/movement_wd_det_list&table',
  columns: [
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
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
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'state_name', 
      type: 'text' 
    },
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
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'model_name', 
      type: 'text' 
    },
    { 
      name: 'modification_name', 
      type: 'text' 
    },
    { 
      name: 'color_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sregcode', 'dreg', 'state_name', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name'],
  requiredFields: ['id', 'idfrom', 'idto', 'state', 'state_name', 'dreg', 'sregcode', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name', 'state_sap', 'idmovement'],
  extraColumns: ['idfrom', 'idto'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      },
      {
        id: 'receive',
        label: 'receive',
        permission: 'fi.receive',
        onClick: (row) => console.log('receive:', row.id),
      },
      {
        id: 'repeat_receive',
        label: 'repeat_receive',
        permission: 'fi.repeat_receive',
        onClick: (row) => console.log('repeat_receive:', row.id),
      }
    ],
  },
};

export default movementWdDetListConfig;
