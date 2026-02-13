/**
 * Lead List Configuration
 *
 * Grid schema for the CRM leads table view.
 * Uses externalData (mock) until real API is connected.
 *
 * @module ap
 * @form leads
 * @pageType list
 */

import React from 'react';
import type { GridSchema } from '@/types';
import type { Lead } from '@/types/crm';

// ── Custom Renderers ─────────────────────────────────────────────

const renderStatusBadge = (row: Lead) => {
  if (!row.status_name) return null;
  return React.createElement(
    'span',
    {
      className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold',
      style: {
        backgroundColor: (row.status_color || '#6b7280') + '20',
        color: row.status_color || '#6b7280',
      },
    },
    [
      React.createElement('span', {
        key: 'dot',
        className: 'w-1.5 h-1.5 rounded-full',
        style: { backgroundColor: row.status_color },
      }),
      row.status_name,
    ]
  );
};

const renderColorDot = (row: Lead) => {
  if (!row.hex_value) return row.color_name || '—';
  return React.createElement('span', { className: 'inline-flex items-center gap-1.5' }, [
    React.createElement('span', {
      key: 'dot',
      className: 'w-3 h-3 rounded-full border border-gray-600/20 shrink-0',
      style: { backgroundColor: row.hex_value },
    }),
    React.createElement('span', { key: 'name' }, row.color_name),
  ]);
};

const renderPrice = (row: Lead) => {
  if (!row.price_total) return '—';
  return new Intl.NumberFormat('ru-RU').format(row.price_total);
};

const renderPhone = (row: Lead) => {
  return React.createElement(
    'span',
    { className: 'font-mono text-[10px]' },
    row.phone
  );
};

// ── Schema ───────────────────────────────────────────────────────

export const leadListConfig: GridSchema<Lead> = {
  name: 'leads',
  queryPath: 'ap/leads&table',
  columns: [
    {
      name: 'created_on',
      label: 'Дата',
      width: 100,
      sortable: true,
      render: (row) => new Date(row.created_on).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' }),
      asHtml: true,
    },
    {
      name: 'full_name',
      label: 'Клиент',
      width: 180,
      sortable: true,
      searchable: true,
    },
    {
      name: 'phone',
      label: 'Телефон',
      width: 140,
      searchable: true,
      render: renderPhone,
      asHtml: true,
    },
    {
      name: 'model_name',
      label: 'Модель',
      width: 160,
      sortable: true,
      searchable: true,
    },
    {
      name: 'color_name',
      label: 'Цвет',
      width: 120,
      render: renderColorDot,
      asHtml: true,
    },
    {
      name: 'source_name',
      label: 'Источник',
      width: 120,
      sortable: true,
    },
    {
      name: 'status_name',
      label: 'Статус',
      width: 130,
      sortable: true,
      render: renderStatusBadge,
      asHtml: true,
    },
    {
      name: 'user_name',
      label: 'Менеджер',
      width: 150,
      sortable: true,
    },
    {
      name: 'last_note',
      label: 'Последняя заметка',
      width: 200,
    },
    {
      name: 'price_total',
      label: 'Сумма',
      width: 120,
      sortable: true,
      render: renderPrice,
      asHtml: true,
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'full_name', type: 'text' },
    { name: 'phone', type: 'text' },
    { name: 'status_id', type: 'equal' },
    { name: 'source_id', type: 'equal' },
    { name: 'user_id', type: 'equal' },
  ],
  searchFields: ['full_name', 'phone', 'model_name'],
  requiredFields: [
    'id', 'full_name', 'phone', 'status_id', 'status_name',
    'status_color', 'status_text_color', 'source_id', 'source_name',
    'user_id', 'user_name',
  ],
  extraColumns: ['id', 'hex_value', 'status_color', 'status_text_color'],
  defaultSort: ['-created_on'],
  defaultLimit: 25,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Новый лид',
      permission: 'fi.add',
    },
    edit: {
      label: 'Открыть',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};

export default leadListConfig;
