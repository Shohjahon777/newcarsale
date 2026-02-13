/**
 * Natural Client List Configuration
 * 
 * Individual (physical person) clients management.
 * 
 * @module ap
 * @form natural_client_list
 * @pageType list
 * @complexity 3 - Has passport data, audit history
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer, DEFAULT_STATUS_COLORS } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface NaturalClient {
  client_id: number;
  name: string;
  inn: string;
  passport_serial_no?: string;
  passport_issue_place?: string;
  passport_issue_date?: string;
  passport_expiry_date?: string;
  birthday?: string;
  address?: string;
  phone_number?: string;
  email?: string;
  gender?: string;
  gender_name?: string;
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

export const naturalClientListConfig: GridSchema<NaturalClient> = {
  name: 'natural_client_list',
  queryPath: 'ap/natural_client_list&table',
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
      label: 'ФИО', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'passport_serial_no', 
      label: 'Паспорт', 
      width: 120, 
      sortable: true, 
      searchable: true 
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
      name: 'gender_name', 
      label: 'Пол', 
      width: 100,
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
    { name: 'passport_serial_no', type: 'text' },
    { name: 'address', type: 'text' },
    { name: 'phone_number', type: 'text' },
    { name: 'gender_name', type: 'text', extra: true },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
    { name: 'region_id', type: 'select', decorateWith: 'region_name' },
  ],
  searchFields: ['name', 'passport_serial_no', 'phone_number', 'address', 'inn'],
  requiredFields: ['client_id', 'name', 'inn'],
  extraColumns: ['client_id', 'passport_issue_place', 'passport_issue_date', 'passport_expiry_date', 'birthday', 'email', 'region_name', 'activity_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_id,
  actions: {
    add: {
      label: 'Добавить клиента',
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
        id: 'natural_audit',
        label: 'История клиента',
        permission: 'fi.natural_audit',
        onClick: (row) => console.log('Open natural audit for client:', row.client_id),
      },
    ],
  },
};

export default naturalClientListConfig;
