/**
 * Form Registry
 * 
 * Centralized configuration for all grid-based forms.
 * Maps legacy Biruni paths to GridSchema configurations.
 * 
 * This replaces the AngularJS HTML template configurations
 * with TypeScript-based schemas that are type-safe and IDE-friendly.
 */

import React from 'react';
import type { GridSchema } from '@/types';

// ============================================================================
// Status Badge Renderer
// ============================================================================

/**
 * Renders a status badge with color coding
 */
export function renderStatusBadge(row: unknown, value: unknown) {
  const status = String(value || '');
  
  const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    'A': { bg: 'bg-green-500/10', text: 'text-green-400', label: 'Активен' },
    'D': { bg: 'bg-gray-500/10', text: 'text-gray-400', label: 'Удален' },
    'B': { bg: 'bg-yellow-500/10', text: 'text-yellow-400', label: 'Заблокирован' },
    'N': { bg: 'bg-blue-500/10', text: 'text-blue-400', label: 'Новый' },
  };

  const config = statusConfig[status] || { bg: 'bg-gray-500/10', text: 'text-gray-400', label: status };

  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}

// ============================================================================
// Entity Types
// ============================================================================

export interface Dealer {
  dealer_id: number;
  code: string;
  name: string;
  name_uz?: string;
  region_id?: number;
  region_name?: string;
  address?: string;
  phone_number?: string;
  fax?: string;
  note?: string;
  rating?: number;
  rating_value?: number;
  state: string;
  state_name?: string;
}

export interface User {
  user_id: number;
  name: string;
  login: string;
  role_ids?: number[];
  role_names?: string;
  manager_id?: number;
  manager_name?: string;
  state: string;
  state_name?: string;
}

export interface Role {
  role_id: number;
  name: string;
  pcode?: string;
  state: string;
  state_name?: string;
  user_count?: number;
  form_count?: number;
}

export interface Color {
  color_id: number;
  code: string;
  name: string;
  name_en?: string;
  name_uz?: string;
  hex_code?: string;
  state: string;
  state_name?: string;
}

export interface Property {
  id: number;
  scode: string;
  sname: string;
  sshortname?: string;
  sfactorynum?: string;
  idpropertytype: number;
  propertytype_hl?: string;
  idtakingtype: number;
  idtakingtype_hl?: string;
}

// ============================================================================
// Form Configurations
// ============================================================================

/**
 * Dealer List Configuration
 */
export const dealerListConfig: GridSchema<Dealer> = {
  name: 'dealer_list',
  queryPath: 'ap/dealer_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Код', 
      width: 80, 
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
      name: 'region_name', 
      label: 'Регион', 
      width: 150,
      sortable: true,
    },
    { 
      name: 'address', 
      label: 'Адрес', 
      width: 200,
      hidden: true,
    },
    { 
      name: 'phone_number', 
      label: 'Телефон', 
      width: 120,
    },
    { 
      name: 'rating', 
      label: 'Рейтинг', 
      width: 80,
      sortBy: 'rating_value',
      asHtml: true,
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
  ],
  filters: [
    { name: 'dealer_id', type: 'equal', extra: true },
    { name: 'code', type: 'text' },
    { name: 'name', type: 'text' },
    { name: 'region_id', type: 'select', decorateWith: 'region_name' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['code', 'name'],
  requiredFields: ['dealer_id', 'name', 'name_uz'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
      modal: 'ap/dealer',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
      modal: 'ap/dealer',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_users',
        label: 'Привязать пользователей',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('Bind users to dealer:', row.dealer_id),
      },
    ],
  },
};

/**
 * User List Configuration
 */
export const userListConfig: GridSchema<User> = {
  name: 'user_list',
  queryPath: 'core/md/user$list',
  columns: [
    { 
      name: 'name', 
      label: 'ФИО', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Логин', 
      width: 120, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Роли', 
      width: 200,
      searchable: true,
    },
    { 
      name: 'manager_name', 
      label: 'Руководитель', 
      width: 150,
      searchable: true,
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
  ],
  filters: [
    { name: 'user_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'login', type: 'text' },
    { name: 'role_ids', type: 'multiselect', decorateWith: 'role_names' },
    { name: 'manager_id', type: 'select', decorateWith: 'manager_name' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.user_id,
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
        id: 'bind_forms',
        label: 'Привязать формы',
        permission: 'fi.bind_forms',
        onClick: (row) => console.log('Bind forms to user:', row.user_id),
      },
      {
        id: 'tokens',
        label: 'Токены',
        permission: 'fi.tokens',
        onClick: (row) => console.log('View tokens for user:', row.user_id),
      },
    ],
  },
};

/**
 * Role List Configuration
 */
export const roleListConfig: GridSchema<Role> = {
  name: 'role_list',
  queryPath: 'core/md/role_list&table',
  columns: [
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
      render: (row) => renderStatusBadge(row, row.state),
    },
    { 
      name: 'user_count', 
      label: 'Пользователей', 
      width: 120,
      align: 'right',
    },
    { 
      name: 'form_count', 
      label: 'Форм', 
      width: 100,
      align: 'right',
    },
  ],
  filters: [
    { name: 'role_id', type: 'equal', extra: true },
    { name: 'name', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['name', 'state_name'],
  requiredFields: ['role_id', 'name', 'state', 'pcode'],
  extraColumns: ['role_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.role_id,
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
        id: 'bind_users',
        label: 'Привязать пользователей',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('Bind users to role:', row.role_id),
      },
      {
        id: 'bind_forms',
        label: 'Привязать формы',
        permission: 'fi.bind_forms',
        onClick: (row) => console.log('Bind forms to role:', row.role_id),
      },
    ],
  },
};

/**
 * Color List Configuration
 */
export const colorListConfig: GridSchema<Color> = {
  name: 'color_list',
  queryPath: 'ap/color$list',
  columns: [
    { 
      name: 'code', 
      label: 'Код', 
      width: 80, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Название (RU)', 
      width: 150, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'name_en', 
      label: 'Название (EN)', 
      width: 150, 
      sortable: true,
    },
    { 
      name: 'name_uz', 
      label: 'Название (UZ)', 
      width: 150, 
      sortable: true,
    },
    { 
      name: 'hex_code', 
      label: 'HEX', 
      width: 100,
      render: (row) => row.hex_code ? (
        <div className="flex items-center gap-2">
          <div 
            className="w-4 h-4 rounded border border-gray-600" 
            style={{ backgroundColor: row.hex_code }} 
          />
          <span>{row.hex_code}</span>
        </div>
      ) : null,
    },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 100,
      render: (row) => renderStatusBadge(row, row.state),
    },
  ],
  filters: [
    { name: 'color_id', type: 'equal', extra: true },
    { name: 'code', type: 'text' },
    { name: 'name', type: 'text' },
    { name: 'state', type: 'select', decorateWith: 'state_name' },
  ],
  searchFields: ['code', 'name', 'name_en'],
  requiredFields: ['color_id', 'code', 'name'],
  extraColumns: ['color_id'],
  defaultSort: ['code'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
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

/**
 * Property List Configuration
 */
export const propertyListConfig: GridSchema<Property> = {
  name: 'property_list',
  queryPath: 'prt/property_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Код', 
      width: 100, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sname', 
      label: 'Название', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sshortname', 
      label: 'Краткое название', 
      width: 150, 
      searchable: true 
    },
    { 
      name: 'sfactorynum', 
      label: 'Заводской номер', 
      width: 130, 
    },
    { 
      name: 'propertytype_hl', 
      label: 'Тип', 
      width: 150,
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Способ получения', 
      width: 150,
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'scode', type: 'text' },
    { name: 'sname', type: 'text' },
    { name: 'sshortname', type: 'text' },
    { name: 'sfactorynum', type: 'text' },
    { name: 'idpropertytype', type: 'select', decorateWith: 'propertytype_hl' },
    { name: 'idtakingtype', type: 'select', decorateWith: 'idtakingtype_hl' },
  ],
  searchFields: ['scode', 'sname', 'sshortname'],
  requiredFields: ['id', 'scode', 'sname', 'sshortname', 'sfactorynum', 'propertytype_hl', 'idpropertytype', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idpropertytype', 'idtakingtype'],
  defaultSort: ['sname'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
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
        id: 'print',
        label: 'Печать',
        permission: 'fi.print',
        onClick: (row) => console.log('Print property:', row.id),
      },
    ],
  },
};

// ============================================================================
// Registry
// ============================================================================

// Import auto-generated form configurations
import { GENERATED_FORM_REGISTRY } from './generated-forms';

/**
 * Manual Form Registry
 * 
 * These are manually configured forms with custom behavior.
 * They take precedence over generated forms.
 */
const MANUAL_FORM_REGISTRY: Record<string, GridSchema<unknown>> = {
  // AP (Auto Parts) Module - Custom configurations
  'ap/dealer_list': dealerListConfig as GridSchema<unknown>,
  'ap/color_list': colorListConfig as GridSchema<unknown>,
  
  // Core Module
  'core/md/user_list': userListConfig as GridSchema<unknown>,
  'core/md/role_list': roleListConfig as GridSchema<unknown>,
  
  // PRT (Property) Module
  'prt/property_list': propertyListConfig as GridSchema<unknown>,
};

/**
 * Combined Form Registry
 * 
 * Merges generated forms with manual overrides.
 * Manual configurations take precedence over generated ones.
 */
export const FORM_REGISTRY: Record<string, GridSchema<unknown>> = {
  ...GENERATED_FORM_REGISTRY,
  ...MANUAL_FORM_REGISTRY,
};

/**
 * Get form configuration by path
 */
export function getFormConfig<T = unknown>(path: string): GridSchema<T> | null {
  return (FORM_REGISTRY[path] as GridSchema<T>) || null;
}

/**
 * Check if a form exists in the registry
 */
export function hasFormConfig(path: string): boolean {
  return path in FORM_REGISTRY;
}

/**
 * Get all registered form paths
 */
export function getRegisteredForms(): string[] {
  return Object.keys(FORM_REGISTRY);
}

/**
 * Get form paths grouped by module
 */
export function getFormsByModule(): Record<string, string[]> {
  const forms = getRegisteredForms();
  const grouped: Record<string, string[]> = {};
  
  forms.forEach(path => {
    const [module] = path.split('/');
    if (!grouped[module]) grouped[module] = [];
    grouped[module].push(path);
  });
  
  return grouped;
}
