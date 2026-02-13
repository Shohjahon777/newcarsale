/**
 * Modification List Configuration
 * 
 * Vehicle modifications/variants for each model.
 * 
 * @module ap
 * @form modification_list
 * @pageType list
 * @complexity 3 - Has producing status, ordering, colors link
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer, DEFAULT_STATUS_COLORS } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Modification {
  modification_id: number;
  code: string;
  name: string;
  factory_name?: string;
  model_id?: number;
  model_name?: string;
  option_set_id?: number;
  option_set?: string;
  price?: number;
  state: string;
  state_name?: string;
  producing: string;
  producing_name?: string;
  pcode?: string;
  saddoptions?: string;
}

// ============================================================================
// Status Configuration
// ============================================================================

const PRODUCING_STATUS_COLORS = {
  'Y': { label: 'Производится', bg: 'bg-green-500/10', text: 'text-green-400' },
  'N': { label: 'Остановлен', bg: 'bg-red-500/10', text: 'text-red-400' },
};

const renderStatus = createStatusRenderer(DEFAULT_STATUS_COLORS, 'state');
const renderProducing = createStatusRenderer(PRODUCING_STATUS_COLORS, 'producing');

// ============================================================================
// Grid Schema
// ============================================================================

export const modificationListConfig: GridSchema<Modification> = {
  name: 'modification_list',
  queryPath: 'ap/modification_list&table',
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
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'model_name', 
      label: 'Модель', 
      width: 150, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'option_set', 
      label: 'Набор опций', 
      width: 180, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'price', 
      label: 'Цена', 
      width: 120,
      align: 'right',
      format: 'amount',
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatus(row, row.state),
    },
    { 
      name: 'producing_name', 
      label: 'Производство', 
      width: 120,
      render: (row) => renderProducing(row, row.producing),
    },
    { 
      name: 'pcode', 
      label: 'P-код', 
      width: 80,
      sortable: true,
    },
    { 
      name: 'saddoptions', 
      label: 'Доп. опции', 
      width: 120,
    },
  ],
  filters: [
    { name: 'modification_id', type: 'equal', extra: true },
    { name: 'code', type: 'text' },
    { name: 'name', type: 'text' },
    { name: 'factory_name', type: 'text' },
    { name: 'option_set_id', type: 'select', decorateWith: 'option_set' },
    { name: 'model_id', type: 'select', decorateWith: 'model_name' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'factory_name', 'code', 'model_name', 'pcode', 'saddoptions'],
  requiredFields: ['modification_id', 'name', 'factory_name', 'saddoptions', 'producing'],
  extraColumns: ['modification_id', 'factory_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.modification_id,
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
    row: [
      {
        id: 'colors',
        label: 'Цвета',
        permission: 'fi.colors',
        onClick: (row) => console.log('Open colors for modification:', row.modification_id),
      },
      {
        id: 'suspend_producing',
        label: 'Остановить производство',
        permission: 'fi.change_producing',
        show: (row) => row.producing === 'Y',
        onClick: (row) => console.log('Suspend producing for modification:', row.modification_id),
      },
      {
        id: 'resume_producing',
        label: 'Возобновить производство',
        permission: 'fi.change_producing',
        show: (row) => row.producing === 'N',
        onClick: (row) => console.log('Resume producing for modification:', row.modification_id),
      },
      {
        id: 'audit',
        label: 'История',
        permission: 'fi.audit',
        onClick: (row) => console.log('Open audit for modification:', row.modification_id),
      },
    ],
  },
};

export default modificationListConfig;
