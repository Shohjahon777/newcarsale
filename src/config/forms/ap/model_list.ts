/**
 * Model List Configuration
 * 
 * Vehicle models management with photo gallery and modifications.
 * 
 * @module ap
 * @form model_list
 * @pageType list
 * @complexity 4 - Complex with photos, ordering, nested modifications
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer, DEFAULT_STATUS_COLORS } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Model {
  model_id: number;
  code: string;
  name: string;
  state: string;
  state_name?: string;
  pcode?: string;
  country?: string;
  photo_sha?: string;
  model_type?: string;
  delivery_interval_one_client?: number;
  queue_percent?: number;
  waiting_percent?: number;
  archive_percent?: number;
}

// ============================================================================
// Status Configuration
// ============================================================================

const renderStatus = createStatusRenderer(DEFAULT_STATUS_COLORS, 'state');

// ============================================================================
// Custom Renderers
// ============================================================================

const renderPercentage = (value: unknown) => {
  const percent = Number(value) || 0;
  return `${percent}%`;
};

// ============================================================================
// Grid Schema
// ============================================================================

export const modelListConfig: GridSchema<Model> = {
  name: 'model_list',
  queryPath: 'ap/model_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Код', 
      width: 120, 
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
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatus(row, row.state),
    },
    { 
      name: 'pcode', 
      label: 'P-код', 
      width: 80,
      sortable: true,
    },
    { 
      name: 'country', 
      label: 'Страна', 
      width: 120,
      sortable: true,
    },
    { 
      name: 'delivery_interval_one_client', 
      label: 'Интервал поставки', 
      width: 130,
      align: 'right',
    },
    { 
      name: 'queue_percent', 
      label: '% Очередь', 
      width: 100,
      align: 'right',
      render: (row) => renderPercentage(row.queue_percent),
    },
    { 
      name: 'waiting_percent', 
      label: '% Ожидание', 
      width: 100,
      align: 'right',
      render: (row) => renderPercentage(row.waiting_percent),
    },
    { 
      name: 'archive_percent', 
      label: '% Архив', 
      width: 100,
      align: 'right',
      render: (row) => renderPercentage(row.archive_percent),
    },
  ],
  filters: [
    { name: 'model_id', type: 'equal', extra: true },
    { name: 'code', type: 'text' },
    { name: 'name', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: [
    'model_id', 
    'country', 
    'name', 
    'code', 
    'state', 
    'photo_sha', 
    'pcode', 
    'delivery_interval_one_client', 
    'queue_percent', 
    'waiting_percent', 
    'archive_percent', 
    'model_type'
  ],
  extraColumns: ['model_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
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
        id: 'modifications',
        label: 'Модификации',
        permission: 'fi.modifications',
        onClick: (row) => console.log('Open modifications for model:', row.model_id),
      },
      {
        id: 'colors',
        label: 'Цвета',
        permission: 'fi.colors',
        onClick: (row) => console.log('Open colors for model:', row.model_id),
      },
      {
        id: 'photos',
        label: 'Фотографии',
        permission: 'fi.photos',
        onClick: (row) => console.log('Open photos for model:', row.model_id),
      },
      {
        id: 'live_sales',
        label: 'Живые продажи',
        permission: 'fi.live_sales',
        onClick: (row) => console.log('Open live sales for model:', row.model_id),
      },
      {
        id: 'audit',
        label: 'История',
        permission: 'fi.audit',
        onClick: (row) => console.log('Open audit for model:', row.model_id),
      },
      {
        id: 'attach_dealer',
        label: 'Прикрепить дилеров',
        permission: 'fi.audit', // Using audit permission as per legacy
        onClick: (row) => console.log('Attach dealers to model:', row.model_id),
      },
    ],
  },
};

export default modelListConfig;
