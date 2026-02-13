/**
 * MdRoleForm List Configuration
 * 
 * @module core
 * @form md/role_form_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\role_form_list.html
 * @generatedAt 2026-02-09T10:43:54.575Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdRoleForm {
  form: number;
  form_name?: string;
  has_action?: string;
  access_type?: string;
  menu_names?: string;
  filial_access_name?: string;
  a_kind?: string;
  g_kind?: string;
  o_kind?: string;
  form_types?: string;
  form_type_names?: string;
  menu_codes?: string;
  has_action_name?: string;
  filial_access?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdRoleFormListConfig: GridSchema<MdRoleForm> = {
  name: 'md/role_form_list',
  queryPath: 'core/md/role_form_list&table',
  columns: [
    { 
      name: 'form_name', 
      label: 'Form Name' 
    },
    { 
      name: 'menu_names', 
      label: 'Menu Names',
      sortBy: 'menu_order' 
    },
    { 
      name: 'filial_access_name', 
      label: 'Filial Access Name' 
    },
    { 
      name: 'a_kind', 
      label: 'A Kind' 
    },
    { 
      name: 'g_kind', 
      label: 'G Kind' 
    },
    { 
      name: 'o_kind', 
      label: 'O Kind' 
    }
  ],
  filters: [
    { 
      name: 'form_name', 
      type: 'text' 
    },
    { 
      name: 'form_types', 
      type: 'text',
      decorateWith: 'form_type_names' 
    },
    { 
      name: 'menu_codes', 
      type: 'text',
      decorateWith: 'menu_names' 
    },
    { 
      name: 'has_action', 
      type: 'text',
      decorateWith: 'has_action_name' 
    },
    { 
      name: 'filial_access', 
      type: 'text',
      decorateWith: 'filial_access_name' 
    }
  ],
  searchFields: ['form_name', 'code'],
  requiredFields: ['form', 'form_name', 'has_action', 'access_type'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.form,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.form),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.form),
      },
      {
        id: 'next',
        label: 'next',
        permission: 'fi.next',
        onClick: (row) => console.log('next:', row.form),
      },
      {
        id: 'access_generate_all',
        label: 'access_generate_all',
        permission: 'fi.access_generate_all',
        onClick: (row) => console.log('access_generate_all:', row.form),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.form),
      }
    ],
  },
};

export default mdRoleFormListConfig;
