/**
 * Location List Configuration
 *
 * Auto-generated from: carsale/page/form/ap/location_list.html
 *
 * @module ap
 * @form location_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

export interface Location {
  id: number;
  sname: string;
}

export const locationListConfig: GridSchema<Location> = {
  name: 'location_list',
  queryPath: 'ap/location_list&table',
  columns: [
    { name: 'sname', label: 'Название', width: 400, sortable: true, searchable: true },
  ],
  filters: [
    { name: 'sname', type: 'text' },
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname'],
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

export default locationListConfig;
