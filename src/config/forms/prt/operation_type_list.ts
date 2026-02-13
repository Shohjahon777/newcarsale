/**
 * OperationType List Configuration
 * 
 * @module prt
 * @form operation_type_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\prt\operation_type_list.html
 * @generatedAt 2026-02-09T10:44:11.802Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface OperationType {
  id: number;
  scode?: string;
  sname?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const operationTypeListConfig: GridSchema<OperationType> = {
  name: 'operation_type_list',
  queryPath: 'prt/operation_type_list&table',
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

export default operationTypeListConfig;
