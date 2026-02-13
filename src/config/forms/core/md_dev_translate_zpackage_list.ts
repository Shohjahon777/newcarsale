/**
 * MdDevTranslateZpackage List Configuration
 * 
 * @module core
 * @form md/dev/translate_zpackage_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\core\md\dev\translate_zpackage_list.html
 * @generatedAt 2026-02-09T10:43:54.565Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface MdDevTranslateZpackage {
  table_name: number;
  trans_count?: number;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const mdDevTranslateZpackageListConfig: GridSchema<MdDevTranslateZpackage> = {
  name: 'md/dev/translate_zpackage_list',
  queryPath: 'core/md/dev/translate_zpackage_list&table',
  columns: [
    { 
      name: 'table_name', 
      label: 'Table Name' 
    },
    { 
      name: 'trans_count', 
      label: 'Trans Count' 
    }
  ],
  filters: [
    { 
      name: 'table_name', 
      type: 'text' 
    }
  ],
  searchFields: ['table_name'],
  requiredFields: ['table_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.table_name,
  actions: {
  },
};

export default mdDevTranslateZpackageListConfig;
