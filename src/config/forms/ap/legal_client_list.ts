/**
 * Legal Client List Configuration
 * 
 * Legal entity (company) clients management.
 * 
 * @module ap
 * @form legal_client_list
 * @pageType list
 * @complexity 3 - Has company data, INN validation, audit history
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer, DEFAULT_STATUS_COLORS } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface LegalClient {
  client_id: number;
  name: string;
  inn: string;
  address?: string;
  phone_number?: string;
  email?: string;
  state: string;
  state_name?: string;
  region_id?: number;
  region_name?: string;
  activity_name?: string;
}

// ============================================================================
// Status Configuration
// ============================================================================

const renderStatus = createStatusRenderer(DEFAULT_STATUS_COLORS, 'state');

// ============================================================================
// Grid Schema
// ============================================================================

export const legalClientListConfig: GridSchema<LegalClient> = {
  name: 'legal_client_list',
  queryPath: 'ap/legal_client_list&table',
  columns: [
    { 
      name: 'inn', 
      label: 'ИНН', 
      width: 120, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Название организации', 
      width: 300, 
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
      searchable: true 
    },
    { 
      name: 'phone_number', 
      label: 'Телефон', 
      width: 130, 
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatus(row, row.state),
    },
  ],
  filters: [
    { name: 'client_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'inn', type: 'text' },
    { name: 'address', type: 'text' },
    { name: 'phone_number', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
    { name: 'region_id', type: 'select', decorateWith: 'region_name' },
  ],
  searchFields: ['name', 'phone_number', 'inn'],
  requiredFields: ['client_id', 'name', 'inn'],
  extraColumns: ['client_id', 'email', 'activity_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_id,
  actions: {
    add: {
      label: 'Добавить организацию',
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
    row: [
      {
        id: 'reference_audit',
        label: 'История изменений',
        permission: 'fi.reference_audit',
        onClick: (row) => console.log('Open reference audit for client:', row.client_id),
      },
      {
        id: 'legal_audit',
        label: 'История клиента',
        permission: 'fi.legal_audit',
        onClick: (row) => console.log('Open legal audit for client:', row.client_id),
      },
    ],
  },
};

export default legalClientListConfig;
