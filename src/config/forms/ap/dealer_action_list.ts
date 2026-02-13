/**
 * Dealer Action List Configuration
 * 
 * Actions/promotions attached to dealers.
 * 
 * @module ap
 * @form dealer_action_list
 * @pageType list
 * @complexity 3 - Has attach/detach mode toggle
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer, DEFAULT_STATUS_COLORS } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface DealerAction {
  action_id: number;
  name: string;
  code?: string;
  payment_months?: number;
  month_day?: number;
  client_kind?: string;
  client_kind_name?: string;
  state?: string;
  state_name?: string;
  dbegin?: string;
  dend?: string;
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

export const dealerActionListConfig: GridSchema<DealerAction> = {
  name: 'dealer_action_list',
  queryPath: 'ap/dealer_action_list&table',
  columns: [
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
      name: 'code', 
      label: 'Код', 
      width: 100,
      sortable: true,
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
  requiredFields: ['action_id', 'name'],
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
    row: [
      {
        id: 'attach',
        label: 'Прикрепить',
        permission: 'fi.attach',
        onClick: (row) => console.log('Attach action:', row.action_id),
      },
      {
        id: 'detach',
        label: 'Открепить',
        permission: 'fi.detach',
        onClick: (row) => console.log('Detach action:', row.action_id),
      },
    ],
  },
};

export default dealerActionListConfig;
