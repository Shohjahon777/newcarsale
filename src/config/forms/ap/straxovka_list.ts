/**
 * Straxovka List Configuration
 * 
 * @module ap
 * @form straxovka_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\straxovka_list.html
 * @generatedAt 2026-02-09T10:43:29.072Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Straxovka {
  straxovka_id: number;
  filial_id?: number;
  LASTNAME?: string;
  FIRSTNAME?: string;
  ENDNAME?: string;
  created_on?: string;
  SERIA?: string;
  NOMER?: string;
  state?: string;
  PDATE?: string;
  EDATE?: string;
  TEXT?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const straxovkaListConfig: GridSchema<Straxovka> = {
  name: 'straxovka_list',
  queryPath: 'ap/straxovka_list&table',
  columns: [
    { 
      name: 'LASTNAME', 
      label: 'LASTNAME' 
    },
    { 
      name: 'FIRSTNAME', 
      label: 'FIRSTNAME' 
    },
    { 
      name: 'SERIA', 
      label: 'SERIA' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    },
    { 
      name: 'PDATE', 
      label: 'PDATE' 
    },
    { 
      name: 'EDATE', 
      label: 'EDATE' 
    },
    { 
      name: 'TEXT', 
      label: 'TEXT' 
    },
    { 
      name: 'ENDNAME', 
      label: 'ENDNAME' 
    }
  ],
  filters: [
    { 
      name: 'LASTNAME', 
      type: 'text' 
    },
    { 
      name: 'FIRSTNAME', 
      type: 'text' 
    },
    { 
      name: 'SERIA', 
      type: 'text' 
    },
    { 
      name: 'created_on', 
      type: 'text' 
    },
    { 
      name: 'state_name', 
      type: 'text' 
    },
    { 
      name: 'PDATE', 
      type: 'text' 
    },
    { 
      name: 'EDATE', 
      type: 'text' 
    },
    { 
      name: 'TEXT', 
      type: 'text' 
    },
    { 
      name: 'ENDNAME', 
      type: 'text' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['straxovka_id', 'filial_id', 'LASTNAME', 'FIRSTNAME', 'ENDNAME', 'created_on', 'SERIA', 'NOMER', 'state', 'PDATE', 'EDATE', 'TEXT'],
  extraColumns: ['straxovka_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.straxovka_id,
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
  },
};

export default straxovkaListConfig;
