/**
 * MdUserToken List Configuration
 * 
 * @module core
 * @form md/user_token_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\user_token_list.html
 * @generatedAt 2026-02-09T10:43:54.583Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdUserToken {
  host_id: number;
  token?: string;
  note?: string;
  last_seen?: string;
  created_on?: string;
  soft_deadline?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdUserTokenListConfig: GridSchema<MdUserToken> = {
  name: 'md/user_token_list',
  queryPath: 'core/md/user_token_list&table',
  columns: [
    { 
      name: 'token', 
      label: 'Token' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'last_seen', 
      label: 'Last Seen' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'soft_deadline', 
      label: 'Soft Deadline' 
    }
  ],
  filters: [
    { 
      name: 'last_seen', 
      type: 'text' 
    },
    { 
      name: 'created_on', 
      type: 'text' 
    }
  ],
  searchFields: ['token', 'note'],
  requiredFields: ['host_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  getRowId: (row) => row.host_id,
  actions: {
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'generate',
        label: 'generate',
        permission: 'fi.generate',
        onClick: (row) => console.log('generate:', row.host_id),
      }
    ],
  },
};

export default mdUserTokenListConfig;
