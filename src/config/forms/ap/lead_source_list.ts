/**
 * Lead Source List Configuration
 * 
 * Sources where leads come from (website, phone, referral, etc.)
 * 
 * @module ap
 * @form lead_source_list
 * @pageType list
 * @complexity 2 - Simple list with photo upload
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface LeadSource {
  id: number;
  name_: string;
  note?: string;
  photo_sha?: string;
  state?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const leadSourceListConfig: GridSchema<LeadSource> = {
  name: 'lead_source_list',
  queryPath: 'ap/lead_source_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Название', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Описание', 
      width: 400, 
      sortable: true, 
      searchable: true 
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'name_', type: 'text' },
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'photo_sha'],
  extraColumns: ['id'],
  defaultSort: ['name_'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить источник Лида',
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

export default leadSourceListConfig;
