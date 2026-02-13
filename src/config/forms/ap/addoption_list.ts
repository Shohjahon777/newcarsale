/**
 * Add Option List Configuration
 * 
 * Additional options/accessories for vehicles.
 * 
 * @module ap
 * @form addoption_list
 * @pageType list
 * @complexity 2 - Simple list with basic CRUD
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface AddOption {
  id: number;
  scode: string;
  sname: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const addoptionListConfig: GridSchema<AddOption> = {
  name: 'addoption_list',
  queryPath: 'ap/addoption_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Код', 
      width: 150, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sname', 
      label: 'Название', 
      width: 350, 
      sortable: true, 
      searchable: true 
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'scode', type: 'text' },
    { name: 'sname', type: 'text' },
  ],
  searchFields: ['scode'],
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

export default addoptionListConfig;
