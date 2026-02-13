/**
 * Action List Configuration
 * 
 * Promotions and payment actions management.
 * 
 * @module ap
 * @form action_list
 * @pageType list
 * @complexity 3 - Has items, date ranges, multiple fields
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer, DEFAULT_STATUS_COLORS } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Action {
  action_id: number;
  code: string;
  name: string;
  state: string;
  state_name?: string;
  client_kind: string;
  client_kind_name?: string;
  payment_months?: number;
  month_day?: number;
  dbegin?: string;
  dend?: string;
  npercent?: number;
  npercentcashback?: number;
  npercentdiscont?: number;
  cashback_months?: number;
  start_after_selling?: string;
  ban?: string;
  template_suffix?: string;
}

// ============================================================================
// Status Configuration
// ============================================================================

const CLIENT_KIND_COLORS = {
  'N': { label: 'Физ. лицо', bg: 'bg-blue-500/10', text: 'text-blue-400' },
  'L': { label: 'Юр. лицо', bg: 'bg-purple-500/10', text: 'text-purple-400' },
};

const renderClientKind = createStatusRenderer(CLIENT_KIND_COLORS, 'client_kind');
const renderStatus = createStatusRenderer(DEFAULT_STATUS_COLORS, 'state');

// ============================================================================
// Grid Schema
// ============================================================================

export const actionListConfig: GridSchema<Action> = {
  name: 'action_list',
  queryPath: 'ap/action_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Код', 
      width: 100, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Название', 
      width: 250, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'payment_months', 
      label: 'Мес. оплаты', 
      width: 100,
      align: 'right',
      asHtml: true,
    },
    { 
      name: 'month_day', 
      label: 'День месяца', 
      width: 100,
      align: 'right',
      asHtml: true,
    },
    { 
      name: 'client_kind_name', 
      label: 'Тип клиента', 
      width: 120,
      render: (row) => renderClientKind(row, row.client_kind),
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatus(row, row.state),
    },
    { 
      name: 'dbegin', 
      label: 'Начало', 
      width: 100,
      sortable: true,
    },
    { 
      name: 'dend', 
      label: 'Окончание', 
      width: 100,
      sortable: true,
    },
    { 
      name: 'npercent', 
      label: '%', 
      width: 80,
      align: 'right',
    },
    { 
      name: 'npercentcashback', 
      label: '% Кэшбэк', 
      width: 100,
      align: 'right',
    },
    { 
      name: 'npercentdiscont', 
      label: '% Скидка', 
      width: 100,
      align: 'right',
    },
    { 
      name: 'cashback_months', 
      label: 'Мес. кэшбэк', 
      width: 100,
      align: 'right',
      asHtml: true,
    },
    { 
      name: 'start_after_selling', 
      label: 'После продажи', 
      width: 110,
      asHtml: true,
    },
  ],
  filters: [
    { name: 'action_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'payment_months', type: 'text' },
    { name: 'client_kind', type: 'select', decorateWith: 'client_kind_name' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
    { name: 'code', type: 'text' },
  ],
  searchFields: ['name', 'code'],
  requiredFields: ['action_id', 'name', 'start_after_selling', 'ban'],
  extraColumns: ['action_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.action_id,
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

export default actionListConfig;
