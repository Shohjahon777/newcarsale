/**
 * Task Manager List Configuration
 * 
 * Task management system for tracking work items.
 * 
 * @module core
 * @form ms/task_manager_list
 * @pageType list
 * @complexity 4 - Has custom statuses, priorities, assignments
 */

import type { GridSchema } from '@/types';
import { createStatusRenderer } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Task {
  task_id: number;
  title: string;
  description?: string;
  task_type_id?: number;
  task_type_name?: string;
  assigned_to_id?: number;
  assigned_to_name?: string;
  assigned_by_id?: number;
  assigned_by_name?: string;
  status: string;
  status_name?: string;
  priority: string;
  priority_name?: string;
  due_date?: string;
  created_on: string;
  completed_on?: string;
  progress?: number;
}

// ============================================================================
// Status Configuration
// ============================================================================

/**
 * Task status colors
 */
export const TASK_STATUS_COLORS = {
  'N': { label: 'Новая', bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-800 dark:text-blue-400' },
  'P': { label: 'В работе', bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-800 dark:text-yellow-400' },
  'R': { label: 'На проверке', bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-800 dark:text-purple-400' },
  'C': { label: 'Завершена', bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-800 dark:text-green-400' },
  'X': { label: 'Отменена', bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600 dark:text-gray-400' },
  'H': { label: 'На удержании', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-800 dark:text-orange-400' },
};

/**
 * Task priority colors
 */
export const TASK_PRIORITY_COLORS = {
  'U': { label: 'Срочно', bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-800 dark:text-red-400' },
  'H': { label: 'Высокий', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-800 dark:text-orange-400' },
  'N': { label: 'Обычный', bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-800 dark:text-blue-400' },
  'L': { label: 'Низкий', bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600 dark:text-gray-400' },
};

const renderTaskStatus = createStatusRenderer(TASK_STATUS_COLORS, 'status');
const renderTaskPriority = createStatusRenderer(TASK_PRIORITY_COLORS, 'priority');

// ============================================================================
// Progress Renderer
// ============================================================================

const renderProgress = (row: Task) => {
  const progress = row.progress || 0;
  const color = progress >= 100 ? 'bg-green-500' : progress >= 50 ? 'bg-blue-500' : 'bg-gray-400';
  
  return (
    `<div class="flex items-center gap-2">
      <div class="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div class="${color} h-full transition-all" style="width: ${progress}%"></div>
      </div>
      <span class="text-xs text-gray-500 w-8">${progress}%</span>
    </div>`
  );
};

// ============================================================================
// Grid Schema
// ============================================================================

export const taskManagerListConfig: GridSchema<Task> = {
  name: 'task_manager_list',
  queryPath: 'core/ms/task_manager_list&table',
  columns: [
    { 
      name: 'title', 
      label: 'Задача', 
      width: 300, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'task_type_name', 
      label: 'Тип', 
      width: 120, 
      sortable: true, 
    },
    { 
      name: 'assigned_to_name', 
      label: 'Исполнитель', 
      width: 150, 
      sortable: true, 
      searchable: true,
    },
    { 
      name: 'status_name', 
      label: 'Статус', 
      width: 120,
      render: (row) => renderTaskStatus(row, row.status),
      asHtml: true,
    },
    { 
      name: 'priority_name', 
      label: 'Приоритет', 
      width: 100,
      render: (row) => renderTaskPriority(row, row.priority),
      asHtml: true,
    },
    { 
      name: 'progress', 
      label: 'Прогресс', 
      width: 120,
      render: (row) => renderProgress(row),
      asHtml: true,
    },
    { 
      name: 'due_date', 
      label: 'Срок', 
      width: 100,
      sortable: true,
    },
    { 
      name: 'created_on', 
      label: 'Создано', 
      width: 100,
      sortable: true,
    },
  ],
  filters: [
    { name: 'task_id', type: 'equal', extra: true },
    { name: 'title', type: 'text' },
    { name: 'task_type_id', type: 'select', decorateWith: 'task_type_name' },
    { name: 'assigned_to_id', type: 'select', decorateWith: 'assigned_to_name' },
    { name: 'assigned_by_id', type: 'select', decorateWith: 'assigned_by_name' },
    { name: 'status', type: 'select', decorateWith: 'status_name' },
    { name: 'priority', type: 'select', decorateWith: 'priority_name' },
    { name: 'due_date', type: 'daterange' },
    { name: 'created_on', type: 'daterange' },
  ],
  searchFields: ['title', 'assigned_to_name'],
  requiredFields: ['task_id', 'title'],
  extraColumns: ['task_id', 'assigned_to_id', 'assigned_by_id', 'task_type_id'],
  defaultSort: ['-created_on'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.task_id,
  actions: {
    add: {
      label: 'Создать задачу',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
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
        id: 'complete',
        label: 'Завершить',
        permission: 'fi.complete',
        show: (row) => row.status !== 'C' && row.status !== 'X',
        onClick: (row) => console.log('Complete task:', row.task_id),
      },
      {
        id: 'assign',
        label: 'Назначить',
        permission: 'fi.assign',
        onClick: (row) => console.log('Assign task:', row.task_id),
      },
      {
        id: 'comments',
        label: 'Комментарии',
        permission: 'fi.comments',
        onClick: (row) => console.log('View comments for task:', row.task_id),
      },
    ],
  },
};

export default taskManagerListConfig;
