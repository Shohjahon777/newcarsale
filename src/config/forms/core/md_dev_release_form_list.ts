/**
 * MdDevReleaseForm List Configuration
 * 
 * @module core
 * @form md/dev/release_form_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\release_form_list.html
 * @generatedAt 2026-02-09T10:43:54.562Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevReleaseForm {
  form: number;
  form_name?: string;
  released?: string;
  ready?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevReleaseFormListConfig: GridSchema<MdDevReleaseForm> = {
  name: 'md/dev/release_form_list',
  queryPath: 'core/md/dev/release_form_list&table',
  columns: [
    { 
      name: 'form', 
      label: 'Form', 
      width: 200 
    },
    { 
      name: 'form_name', 
      label: 'Form Name', 
      width: 240 
    },
    { 
      name: 'released', 
      label: 'Released', 
      width: 240 
    },
    { 
      name: 'ready', 
      label: 'Ready', 
      width: 240 
    }
  ],
  filters: [
    { 
      name: 'form', 
      type: 'text' 
    },
    { 
      name: 'form_name', 
      type: 'text' 
    },
    { 
      name: 'released', 
      type: 'text' 
    },
    { 
      name: 'ready', 
      type: 'text' 
    }
  ],
  searchFields: ['form_name', 'form', 'released', 'ready'],
  requiredFields: ['form', 'form_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  getRowId: (row) => row.form,
  actions: {
  },
};

export default mdDevReleaseFormListConfig;
