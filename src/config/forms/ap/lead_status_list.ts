/**
 * Lead Status List Configuration
 * 
 * Statuses for lead management workflow (New, In Progress, Converted, etc.)
 * 
 * @module ap
 * @form lead_status_list
 * @pageType list
 * @complexity 2 - List with color configuration and ordering
 */

import React from 'react';
import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface LeadStatus {
  id: number;
  name_: string;
  note?: string;
  code?: string;       // Background color hex
  text_code?: string;  // Text color hex
  photo_sha?: string;
}

// ============================================================================
// Custom Renderers
// ============================================================================

/**
 * Renders color swatch for background color
 */
const renderColorSwatch = (row: LeadStatus) => {
  const color = row.code;
  if (!color) return null;
  
  return React.createElement('div', {
    className: 'flex items-center gap-2'
  }, [
    React.createElement('div', {
      key: 'swatch',
      className: 'w-6 h-6 rounded border border-gray-600',
      style: { backgroundColor: color }
    }),
    React.createElement('span', {
      key: 'code',
      className: 'text-xs text-gray-400'
    }, color)
  ]);
};

/**
 * Renders color swatch for text color
 */
const renderTextColorSwatch = (row: LeadStatus) => {
  const color = row.text_code;
  if (!color) return null;
  
  return React.createElement('div', {
    className: 'flex items-center gap-2'
  }, [
    React.createElement('div', {
      key: 'swatch',
      className: 'w-6 h-6 rounded border border-gray-600 flex items-center justify-center',
      style: { backgroundColor: color }
    }, React.createElement('span', {
      className: 'text-[10px] font-bold',
      style: { color: color === '#ffffff' || color === '#fff' ? '#000' : '#fff' }
    }, 'A')),
    React.createElement('span', {
      key: 'code',
      className: 'text-xs text-gray-400'
    }, color)
  ]);
};

// ============================================================================
// Grid Schema
// ============================================================================

export const leadStatusListConfig: GridSchema<LeadStatus> = {
  name: 'lead_status_list',
  queryPath: 'ap/lead_status_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Название', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Описание', 
      width: 300, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'code', 
      label: 'Цвет фона', 
      width: 140,
      render: (row) => renderColorSwatch(row),
      asHtml: true,
    },
    { 
      name: 'text_code', 
      label: 'Цвет текста', 
      width: 140,
      render: (row) => renderTextColorSwatch(row),
      asHtml: true,
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'name_', type: 'text' },
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'code', 'text_code'],
  extraColumns: ['id'],
  defaultSort: ['name_'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить статус',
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
        id: 'ordering',
        label: 'Порядок',
        permission: 'fi.ordering',
        onClick: () => console.log('Open ordering modal'),
      },
    ],
  },
};

export default leadStatusListConfig;
