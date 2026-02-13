/**
 * Catalog List Configuration
 *
 * Auto-generated from: carsale/page/form/ap/catalog_list.html
 *
 * @module ap
 * @form catalog_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

export interface Catalog {
  id: number;
  name: string;
}

export const catalogListConfig: GridSchema<Catalog> = {
  name: 'catalog_list',
  queryPath: 'ap/catalog_list&table',
  columns: [
    { name: 'name', label: 'Название', width: 400, sortable: true, searchable: true },
  ],
  filters: [
    { name: 'id', type: 'equal' },
    { name: 'name', type: 'text' },
  ],
  searchFields: ['name', 'note'],
  requiredFields: ['id', 'name'],
  extraColumns: ['id'],
  defaultSort: ['name'],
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

export default catalogListConfig;
