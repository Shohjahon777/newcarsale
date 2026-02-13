/**
 * Slayder List Configuration
 * 
 * @module ap
 * @form slayder_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\slayder_list.html
 * @generatedAt 2026-02-09T10:43:29.061Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Slayder {
  news_id: number;
  filial_id?: number;
  silka?: string;
  created_on?: string;
  IMGLISTSHA?: string;
  IMGCARDSHA?: string;
  state?: string;
  tip?: string;
  state_name?: string;
  tip_name?: string;
  name?: string;
  title?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const slayderListConfig: GridSchema<Slayder> = {
  name: 'slayder_list',
  queryPath: 'ap/slayder_list&table',
  columns: [
    { 
      name: 'silka', 
      label: 'Silka' 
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
      name: 'tip_name', 
      label: 'Tip Name' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'tip', 
      type: 'text',
      decorateWith: 'tip_name' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['news_id', 'filial_id', 'silka', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state', 'tip'],
  extraColumns: ['news_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.news_id,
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

export default slayderListConfig;
