/**
 * OrderRate List Configuration
 * 
 * @module ap
 * @form order_rate_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\order_rate_list.html
 * @generatedAt 2026-02-09T10:43:29.037Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface OrderRate {
  order_id: number;
  dealer_name?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  rate?: string;
  rate_time?: string;
  contract_code?: string;
  note?: string;
  vin_code?: string;
  dealer_id?: number;
  model_id?: number;
  modification_id?: number;
  color_id?: number;
  rate_date?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const orderRateListConfig: GridSchema<OrderRate> = {
  name: 'order_rate_list',
  queryPath: 'ap/order_rate_list&table',
  columns: [
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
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
      name: 'rate', 
      label: 'Rate',
      asHtml: true 
    },
    { 
      name: 'rate_time', 
      label: 'Rate Time' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'rate_date', 
      type: 'text' 
    }
  ],
  searchFields: ['dealer_name', 'model_name'],
  requiredFields: ['order_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.order_id,
  actions: {
    row: [
      {
        id: 'view_order',
        label: 'view_order',
        permission: 'fi.view_order',
        onClick: (row) => console.log('view_order:', row.order_id),
      }
    ],
  },
};

export default orderRateListConfig;
