/**
 * MdDevForm List Configuration
 * 
 * @module core
 * @form md/dev/form_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\form_list.html
 * @generatedAt 2026-02-09T10:43:54.555Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevForm {
  form: number;
  form_name?: string;
  has_html_name?: string;
  path_code?: string;
  code?: string;
  form_type_names?: string;
  access_position_name?: string;
  flag_names?: string;
  filial_access_name?: string;
  filial_access?: string;
  access_position?: string;
  flag_codes?: string;
  has_html?: string;
  kind?: string;
  kind_name?: string;
  form_types?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevFormListConfig: GridSchema<MdDevForm> = {
  name: 'md/dev/form_list',
  queryPath: 'core/md/dev/form_list&table',
  columns: [
    { 
      name: 'path_code', 
      label: 'Path Code' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'form_name', 
      label: 'Form Name' 
    },
    { 
      name: 'form', 
      label: 'Form' 
    },
    { 
      name: 'form_type_names', 
      label: 'Form Type Names' 
    },
    { 
      name: 'access_position_name', 
      label: 'Access Position Name' 
    },
    { 
      name: 'flag_names', 
      label: 'Flag Names' 
    },
    { 
      name: 'filial_access_name', 
      label: 'Filial Access Name' 
    },
    { 
      name: 'has_html_name', 
      label: 'Has Html Name', 
      width: 40 
    }
  ],
  filters: [
    { 
      name: 'path_code', 
      type: 'equal' 
    },
    { 
      name: 'form', 
      type: 'text' 
    },
    { 
      name: 'filial_access', 
      type: 'text',
      decorateWith: 'filial_access_name' 
    },
    { 
      name: 'access_position', 
      type: 'text',
      decorateWith: 'access_position_name' 
    },
    { 
      name: 'flag_codes', 
      type: 'text',
      decorateWith: 'flag_names' 
    },
    { 
      name: 'has_html', 
      type: 'text',
      decorateWith: 'has_html_name' 
    },
    { 
      name: 'kind', 
      type: 'text',
      decorateWith: 'kind_name' 
    },
    { 
      name: 'form_types', 
      type: 'text',
      decorateWith: 'form_type_names' 
    }
  ],
  searchFields: ['form', 'code', 'form_name'],
  requiredFields: ['form', 'form_name', 'has_html_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.form,
  actions: {
  },
};

export default mdDevFormListConfig;
