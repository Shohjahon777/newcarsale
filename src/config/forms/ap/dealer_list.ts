/**
 * Dealer List Configuration
 * 
 * @module ap
 * @form dealer_list
 * @pageType list
 * @manual true - Contains custom logic, do not auto-generate
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Dealer {
  dealer_id: number;
  code: string;
  name: string;
  name_uz?: string;
  region_id?: number;
  region_name?: string;
  address?: string;
  phone_number?: string;
  fax?: string;
  note?: string;
  rating?: number;
  rating_value?: number;
  state: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const dealerListConfig: GridSchema<Dealer> = {
  name: 'dealer_list',
  queryPath: 'ap/dealer_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Код', 
      width: 80, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Название', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Регион', 
      width: 150,
      sortable: true,
    },
    { 
      name: 'address', 
      label: 'Адрес', 
      width: 200,
      hidden: true,
    },
    { 
      name: 'phone_number', 
      label: 'Телефон', 
      width: 120,
    },
    { 
      name: 'rating', 
      label: 'Рейтинг', 
      width: 80,
      sortBy: 'rating_value',
      asHtml: true,
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
  ],
  filters: [
    { name: 'dealer_id', type: 'equal', extra: true },
    { name: 'code', type: 'text' },
    { name: 'name', type: 'text' },
    { name: 'region_id', type: 'select', decorateWith: 'region_name' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['code', 'name'],
  requiredFields: ['dealer_id', 'name', 'name_uz'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
      modal: 'ap/dealer',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
      modal: 'ap/dealer',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_users',
        label: 'Привязать пользователей',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('Bind users to dealer:', row.dealer_id),
      },
    ],
  },
};

export default dealerListConfig;
