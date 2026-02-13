/**
 * Bank List Configuration
 * 
 * @module ap
 * @form bank_list
 * @pageType list
 * @complexity 1 - Simple CRUD list
 */

import type { GridSchema } from '@/types';

export interface Bank {
  id: number;
  name_ru: string;
  name_uz: string;
  inn: string;
  mfo: string;
  rashot: string;
}

export const bankListConfig: GridSchema<Bank> = {
  name: 'bank_list',
  queryPath: 'ap/bank_list&table',
  columns: [
    { name: 'name_ru', label: 'Название (RU)', width: 200, sortable: true, searchable: true },
    { name: 'name_uz', label: 'Название (UZ)', width: 200, sortable: true, searchable: true },
    { name: 'inn', label: 'ИНН', width: 120, sortable: true },
    { name: 'mfo', label: 'МФО', width: 100, sortable: true },
    { name: 'rashot', label: 'Р/С', width: 180 },
  ],
  filters: [
    { name: 'name_uz', type: 'text' },
    { name: 'name_ru', type: 'text' },
    { name: 'inn', type: 'text' },
    { name: 'mfo', type: 'text' },
  ],
  searchFields: ['name_uz', 'name_ru'],
  requiredFields: ['id', 'name_ru', 'name_uz', 'inn', 'mfo', 'rashot'],
  extraColumns: ['id'],
  defaultSort: ['name_ru'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
};

export default bankListConfig;
