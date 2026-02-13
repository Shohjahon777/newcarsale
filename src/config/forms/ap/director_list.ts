/**
 * Director List Configuration
 * 
 * @module ap
 * @form director_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\director_list.html
 * @generatedAt 2026-02-09T10:43:28.978Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Director {
  id: number;
  sname?: string;
  attorney?: string;
  attorney_uz?: string;
  attorney_date?: string;
  tip?: string;
  tip_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const directorListConfig: GridSchema<Director> = {
  name: 'director_list',
  queryPath: 'ap/director_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'attorney', 
      label: 'Attorney' 
    },
    { 
      name: 'attorney_uz', 
      label: 'Attorney Uz' 
    },
    { 
      name: 'tip_name', 
      label: 'Tip Name' 
    },
    { 
      name: 'attorney_date', 
      label: 'Attorney Date' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'attorney_date', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname', 'attorney', 'attorney_uz', 'attorney_date', 'tip', 'tip_name'],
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
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};

export default directorListConfig;
