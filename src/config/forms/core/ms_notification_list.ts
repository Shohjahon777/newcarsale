/**
 * MsNotification List Configuration
 * 
 * @module core
 * @form ms/notification_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\ms\notification_list.html
 * @generatedAt 2026-02-09T10:43:54.585Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MsNotification {
  notification_id: number;
  created_on?: string;
  filial_name?: string;
  notification_kind_name?: string;
  uri?: string;
  title?: string;
  created_by_name?: string;
  viewed_name?: string;
  filial_id?: number;
  viewed?: string;
  notification_kind?: string;
  created_by?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const msNotificationListConfig: GridSchema<MsNotification> = {
  name: 'ms/notification_list',
  queryPath: 'core/ms/notification_list&table',
  columns: [
    { 
      name: 'filial_name', 
      label: 'Filial Name' 
    },
    { 
      name: 'notification_kind_name', 
      label: 'Notification Kind Name' 
    },
    { 
      name: 'uri', 
      label: 'Uri',
      asHtml: true 
    },
    { 
      name: 'title', 
      label: 'Title' 
    },
    { 
      name: 'created_by_name', 
      label: 'Created By Name' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'viewed_name', 
      label: 'Viewed Name' 
    }
  ],
  filters: [
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'filial_id', 
      type: 'text',
      decorateWith: 'filial_name' 
    },
    { 
      name: 'viewed', 
      type: 'text',
      decorateWith: 'viewed_name' 
    },
    { 
      name: 'notification_kind', 
      type: 'text',
      decorateWith: 'notification_kind_name' 
    },
    { 
      name: 'created_by', 
      type: 'text',
      decorateWith: 'created_by_name' 
    }
  ],
  searchFields: ['title', 'viewed_name', 'created_by_name', 'filial_name'],
  requiredFields: ['notification_id', 'created_on'],
  extraColumns: ['notification_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.notification_id,
  actions: {
  },
};

export default msNotificationListConfig;
