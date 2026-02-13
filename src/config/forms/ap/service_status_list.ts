/**
 * Service Status List Configuration
 *
 * Auto-generated from: carsale/page/form/ap/service_status_list.html
 *
 * @module ap
 * @form service_status_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

export interface ServiceStatus {
  id: number;
  name_: string;
  note?: string;
  code?: string;
}

export const serviceStatusListConfig: GridSchema<ServiceStatus> = {
  name: 'service_status_list',
  queryPath: 'ap/service_status_list&table',
  columns: [
    { name: 'name_', label: 'Название', width: 200, sortable: true, searchable: true },
    { name: 'note', label: 'Описание', width: 200, sortable: true },
    { name: 'code', label: 'Цвет', width: 100, asHtml: 'color' },
  ],
  filters: [
    { name: 'id', type: 'equal' },
    { name: 'name_', type: 'text' },
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'code'],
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

export default serviceStatusListConfig;
