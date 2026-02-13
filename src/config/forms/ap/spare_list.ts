/**
 * Spare List Configuration
 * 
 * @module ap
 * @form spare_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\spare_list.html
 * @generatedAt 2026-02-09T10:43:29.065Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Spare {
  id: number;
  scode?: string;
  sname?: string;
  scn?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const spareListConfig: GridSchema<Spare> = {
  name: 'spare_list',
  queryPath: 'ap/spare_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'scn', 
      label: 'Scn' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'scn', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname', 'scn'],
  requiredFields: ['id', 'scode', 'sname', 'scn', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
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

export default spareListConfig;
