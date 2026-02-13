/**
 * RespPerson List Configuration
 * 
 * @module prt
 * @form resp_person_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\prt\resp_person_list.html
 * @generatedAt 2026-02-09T10:44:11.813Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface RespPerson {
  id: number;
  scode?: string;
  sname?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const respPersonListConfig: GridSchema<RespPerson> = {
  name: 'resp_person_list',
  queryPath: 'prt/resp_person_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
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
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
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

export default respPersonListConfig;
