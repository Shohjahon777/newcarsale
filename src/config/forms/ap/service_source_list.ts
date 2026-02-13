/**
 * Service Source List Configuration
 *
 * Auto-generated from: carsale/page/form/ap/service_source_list.html
 *
 * @module ap
 * @form service_source_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

export interface ServiceSource {
  id: number;
  name_: string;
  note?: string;
}

export const serviceSourceListConfig: GridSchema<ServiceSource> = {
  name: 'service_source_list',
  queryPath: 'ap/service_source_list&table',
  columns: [
    { name: 'name_', label: 'Название', width: 250, sortable: true, searchable: true },
    { name: 'note', label: 'Описание', width: 250, sortable: true },
  ],
  filters: [
    { name: 'id', type: 'equal' },
    { name: 'name_', type: 'text' },
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note'],
  extraColumns: ['id'],
  defaultSort: ['name_'],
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

export default serviceSourceListConfig;
