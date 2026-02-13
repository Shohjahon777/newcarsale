/**
 * Message List Configuration
 * 
 * Internal messaging system for users.
 * 
 * @module core
 * @form ms/message_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Message {
  message_id: number;
  subject: string;
  sender_name: string;
  sender_id: number;
  created_on: string;
  is_read: string;
  is_read_name?: string;
  message_type: string;
  message_type_name?: string;
  priority?: string;
  priority_name?: string;
}

// ============================================================================
// Helpers
// ============================================================================

const renderReadStatus = (row: Message) => {
  const isUnread = row.is_read === 'N';
  return (
    `<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
      isUnread 
        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' 
        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
    }">
      ${isUnread ? 'Новое' : 'Прочитано'}
    </span>`
  );
};

const renderPriority = (row: Message) => {
  const colors: Record<string, string> = {
    'H': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    'N': 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    'L': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  };
  const color = colors[row.priority || 'N'] || colors['N'];
  return (
    `<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${color}">
      ${row.priority_name || row.priority || '-'}
    </span>`
  );
};

// ============================================================================
// Grid Schema
// ============================================================================

export const messageListConfig: GridSchema<Message> = {
  name: 'message_list',
  queryPath: 'core/ms/message_list&table',
  columns: [
    { 
      name: 'subject', 
      label: 'Тема', 
      width: 300, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sender_name', 
      label: 'Отправитель', 
      width: 150, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'created_on', 
      label: 'Дата', 
      width: 150,
      sortable: true,
    },
    { 
      name: 'is_read_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderReadStatus(row),
      asHtml: true,
    },
    { 
      name: 'priority_name', 
      label: 'Приоритет', 
      width: 100,
      render: (row) => renderPriority(row),
      asHtml: true,
    },
  ],
  filters: [
    { name: 'message_id', type: 'equal', extra: true },
    { name: 'subject', type: 'text' },
    { name: 'sender_id', type: 'select', decorateWith: 'sender_name' },
    { name: 'is_read', type: 'select', decorateWith: 'is_read_name' },
    { name: 'message_type', type: 'select', decorateWith: 'message_type_name' },
    { name: 'created_on', type: 'daterange' },
  ],
  searchFields: ['subject', 'sender_name'],
  requiredFields: ['message_id', 'subject', 'sender_name'],
  extraColumns: ['message_id', 'sender_id'],
  defaultSort: ['-created_on'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'view',
  sticky: true,
  getRowId: (row) => row.message_id,
  actions: {
    add: {
      label: 'Написать',
      permission: 'fi.add',
    },
    view: {
      label: 'Просмотр',
      permission: 'fi.view',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'reply',
        label: 'Ответить',
        permission: 'fi.reply',
        onClick: (row) => console.log('Reply to message:', row.message_id),
      },
      {
        id: 'forward',
        label: 'Переслать',
        permission: 'fi.forward',
        onClick: (row) => console.log('Forward message:', row.message_id),
      },
    ],
  },
};

export default messageListConfig;
