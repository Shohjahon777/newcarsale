/**
 * HistoryServices List Configuration
 * 
 * @module ap
 * @form history_services_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\history_services_list.html
 * @generatedAt 2026-02-09T10:43:28.986Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface HistoryServices {
  model_id: number;
  modification_id?: number;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  created_on?: string;
  client_id?: number;
  client_name?: string;
  user_id?: number;
  user_name?: string;
  source_id?: number;
  sources_name?: string;
  status_id?: number;
  status_name?: string;
  color_id?: number;
  region_id?: number;
  region_name?: string;
  service_date_html?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const historyServicesListConfig: GridSchema<HistoryServices> = {
  name: 'history_services_list',
  queryPath: 'ap/history_services_list&table',
  columns: [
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
      name: 'vin_code', 
      label: 'Vin Code' 
    }
  ],
  filters: [
    { 
      name: 'created_on', 
      type: 'text' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'user_id', 
      type: 'text',
      decorateWith: 'user_name' 
    },
    { 
      name: 'source_id', 
      type: 'text',
      decorateWith: 'sources_name' 
    },
    { 
      name: 'status_id', 
      type: 'text',
      decorateWith: 'status_name' 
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
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    },
    { 
      name: 'service_date_html', 
      type: 'text',
      extra: true 
    }
  ],
  searchFields: ['model_name', 'modification_name', 'color_name', 'vin_code'],
  requiredFields: ['model_id', 'modification_id', 'vin_code'],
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
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'change_status',
        label: 'change_status',
        permission: 'fi.change_status',
        onClick: (row) => console.log('change_status:', row.model_id),
      },
      {
        id: 'change_pol',
        label: 'change_pol',
        permission: 'fi.change_pol',
        onClick: (row) => console.log('change_pol:', row.model_id),
      },
      {
        id: 'resend_request',
        label: 'resend_request',
        permission: 'fi.resend_request',
        onClick: (row) => console.log('resend_request:', row.model_id),
      },
      {
        id: 'accept_request',
        label: 'accept_request',
        permission: 'fi.accept_request',
        onClick: (row) => console.log('accept_request:', row.model_id),
      },
      {
        id: 'change_user_pol',
        label: 'change_user_pol',
        permission: 'fi.change_user_pol',
        onClick: (row) => console.log('change_user_pol:', row.model_id),
      }
    ],
  },
};

export default historyServicesListConfig;
