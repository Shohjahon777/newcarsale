/**
 * Directordealer List Configuration
 * 
 * @module ap
 * @form directordealer_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\directordealer_list.html
 * @generatedAt 2026-02-09T10:43:28.976Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Directordealer {
  id: number;
  dealer_id?: number;
  director_id?: number;
  sDirectorDealer?: string;
  dealer_name?: string;
  director_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const directordealerListConfig: GridSchema<Directordealer> = {
  name: 'directordealer_list',
  queryPath: 'ap/directordealer_list&table',
  columns: [
    { 
      name: 'sDirectorDealer', 
      label: 'SDirectorDealer' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'director_name', 
      label: 'Director Name' 
    }
  ],
  filters: [
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'director_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sDirectorDealer', 'director_name'],
  requiredFields: ['id', 'dealer_id', 'director_id', 'sDirectorDealer', 'dealer_name', 'director_name'],
  extraColumns: ['id', 'dealer_id', 'director_id'],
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

export default directordealerListConfig;
