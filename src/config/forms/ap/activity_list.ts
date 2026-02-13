/**
 * Activity List Configuration
 *
 * Auto-generated from: carsale/page/form/ap/activity_list.html
 *
 * @module ap
 * @form activity_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

export interface Activity {
  id: number;
  scode: string;
  sname: string;
}

export const activityListConfig: GridSchema<Activity> = {
  name: 'activity_list',
  queryPath: 'ap/activity_list&table',
  columns: [
    { name: 'scode', label: 'Код', width: 150, sortable: true, searchable: true },
    { name: 'sname', label: 'Название', width: 300, sortable: true, searchable: true },
  ],
  filters: [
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
  actions: {
    add: { label: 'Добавить' },
    edit: { label: 'Редактировать' },
    delete: { label: 'Удалить', confirm: true },
  },
  getRowId: (row) => row.id,
};

export default activityListConfig;
