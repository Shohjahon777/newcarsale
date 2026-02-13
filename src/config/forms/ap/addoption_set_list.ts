/**
 * Add Option Set List Configuration
 * 
 * Sets/bundles of additional options.
 * 
 * @module ap
 * @form addoption_set_list
 * @pageType list
 * @complexity 2 - Has multi-select options
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface AddOptionSet {
  id: number;
  scode: string;
  sname: string;
  soptions?: string;
  soptions_codes?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const addoptionSetListConfig: GridSchema<AddOptionSet> = {
  name: 'addoption_set_list',
  queryPath: 'ap/addoption_set_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Код', 
      width: 120, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sname', 
      label: 'Название', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'soptions', 
      label: 'Опции', 
      width: 300, 
    },
    { 
      name: 'soptions_codes', 
      label: 'Коды опций', 
      width: 200,
      searchable: true, 
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'scode', type: 'text' },
    { name: 'sname', type: 'text' },
    { name: 'soptions_codes', type: 'text' },
  ],
  searchFields: ['scode', 'soptions_codes'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['sname'],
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

export default addoptionSetListConfig;
