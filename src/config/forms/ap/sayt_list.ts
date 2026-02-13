/**
 * Sayt List Configuration
 * 
 * @module ap
 * @form sayt_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\sayt_list.html
 * @generatedAt 2026-02-09T10:43:29.051Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Sayt {
  news_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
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

export const saytListConfig: GridSchema<Sayt> = {
  name: 'sayt_list',
  queryPath: 'ap/sayt_list&table',
  columns: [
    { 
      name: 'title_ru', 
      label: 'Title Ru' 
    },
    { 
      name: 'title_en', 
      label: 'Title En' 
    },
    { 
      name: 'title_uz', 
      label: 'Title Uz' 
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
  requiredFields: ['news_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state', 'tip'],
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

export default saytListConfig;
