/**
 * Message List Configuration
 * 
 * @module ap
 * @form message_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\message_list.html
 * @generatedAt 2026-02-09T10:43:29.001Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Message {
  message_id: number;
  client_name?: string;
  order_code?: string;
  phone_number?: string;
  public_text?: string;
  error_text?: string;
  sent_on?: string;
  state_name?: string;
  order_id?: number;
  vin_code?: string;
  contract_code?: string;
  client_id?: number;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const messageListConfig: GridSchema<Message> = {
  name: 'message_list',
  queryPath: 'ap/message_list&table',
  columns: [
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'order_code', 
      label: 'Order Code' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'public_text', 
      label: 'Public Text' 
    },
    { 
      name: 'error_text', 
      label: 'Error Text' 
    },
    { 
      name: 'sent_on', 
      label: 'Sent On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'order_code', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'message_id', 
      type: 'equal' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'sent_on', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['client_name', 'phone_number', 'order_code'],
  requiredFields: ['message_id'],
  extraColumns: ['order_id', 'vin_code', 'contract_code'],
  defaultSort: ['order_id'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.message_id,
  actions: {
  },
};

export default messageListConfig;
