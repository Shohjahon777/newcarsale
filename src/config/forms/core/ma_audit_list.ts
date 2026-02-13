/**
 * MaAudit List Configuration
 * 
 * @module core
 * @form ma/audit_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\ma\audit_list.html
 * @generatedAt 2026-02-09T10:43:54.552Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MaAudit {
  t_id: number;
  t_timestamp?: string;
  form?: string;
  table_name?: string;
  t_user_name?: string;
  t_event_name?: string;
  t_user_id?: number;
  t_event?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const maAuditListConfig: GridSchema<MaAudit> = {
  name: 'ma/audit_list',
  queryPath: 'core/ma/audit_list&table',
  columns: [
    { 
      name: 'table_name', 
      label: 'Table Name', 
      width: 240 
    },
    { 
      name: 't_user_name', 
      label: 'T User Name', 
      width: 240 
    },
    { 
      name: 't_event_name', 
      label: 'T Event Name', 
      width: 240 
    },
    { 
      name: 't_timestamp', 
      label: 'T Timestamp', 
      width: 240 
    }
  ],
  filters: [
    { 
      name: 't_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'table_name', 
      type: 'text' 
    },
    { 
      name: 't_user_id', 
      type: 'text',
      decorateWith: 't_user_name' 
    },
    { 
      name: 't_event', 
      type: 'text',
      decorateWith: 't_event_name' 
    },
    { 
      name: 't_timestamp', 
      type: 'text' 
    }
  ],
  searchFields: ['table_name', 't_user_name', 't_event_name'],
  requiredFields: ['t_id', 't_timestamp', 'form'],
  extraColumns: ['t_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.t_id,
  actions: {
    row: [
      {
        id: 'detail',
        label: 'detail',
        permission: 'fi.detail',
        onClick: (row) => console.log('detail:', row.t_id),
      }
    ],
  },
};

export default maAuditListConfig;
