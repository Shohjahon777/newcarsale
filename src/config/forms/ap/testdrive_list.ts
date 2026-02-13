/**
 * Testdrive List Configuration
 * 
 * @module ap
 * @form testdrive_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\testdrive_list.html
 * @generatedAt 2026-02-09T10:43:29.074Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Testdrive {
  testdrive_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
  created_on?: string;
  test_date?: string;
  state?: string;
  title?: string;
  user_id?: number;
  user_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const testdriveListConfig: GridSchema<Testdrive> = {
  name: 'testdrive_list',
  queryPath: 'ap/testdrive_list&table',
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
      name: 'test_date', 
      label: 'Test Date' 
    },
    { 
      name: 'state', 
      label: 'State',
      asHtml: true 
    },
    { 
      name: 'user_name', 
      label: 'User Name' 
    },
    { 
      name: 'title', 
      label: 'Title' 
    }
  ],
  filters: [
    { 
      name: 'title_ru', 
      type: 'text' 
    },
    { 
      name: 'title_en', 
      type: 'text' 
    },
    { 
      name: 'title_uz', 
      type: 'text' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['testdrive_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'test_date', 'state', 'title', 'user_id', 'user_name'],
  extraColumns: ['testdrive_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.testdrive_id,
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
        id: 'change_status',
        label: 'change_status',
        permission: 'fi.change_status',
        onClick: (row) => console.log('change_status:', row.testdrive_id),
      },
      {
        id: 'change_pol',
        label: 'change_pol',
        permission: 'fi.change_pol',
        onClick: (row) => console.log('change_pol:', row.testdrive_id),
      },
      {
        id: 'change_user_pol',
        label: 'change_user_pol',
        permission: 'fi.change_user_pol',
        onClick: (row) => console.log('change_user_pol:', row.testdrive_id),
      }
    ],
  },
};

export default testdriveListConfig;
