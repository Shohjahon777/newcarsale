/**
 * Akcii List Configuration
 * 
 * @module ap
 * @form akcii_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\akcii_list.html
 * @generatedAt 2026-02-09T10:43:28.968Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Akcii {
  akcii_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
  created_on?: string;
  IMGLISTSHA?: string;
  IMGCARDSHA?: string;
  state?: string;
  state_name?: string;
  // name?: string;
  title?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const akciiListConfig: GridSchema<Akcii> = {
  name: 'akcii_list',
  queryPath: 'ap/akcii_list&table',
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
    }
  ],
  filters: [
    // { 
    //   name: 'name', 
    //   type: 'text' 
    // },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['akcii_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state'],
  extraColumns: ['akcii_id'],
  defaultSort: ['created_on'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.akcii_id,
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

export default akciiListConfig;
