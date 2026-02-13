/**
 * ModifBankDetail List Configuration
 * 
 * @module ap
 * @form modif_bank_detail_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\modif_bank_detail_list.html
 * @generatedAt 2026-02-09T10:43:29.010Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ModifBankDetail {
  id: number;
  model_id?: number;
  modification_id?: number;
  smodif?: string;
  idbankdetail?: string;
  sbankdetail?: string;
  smodel?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const modifBankDetailListConfig: GridSchema<ModifBankDetail> = {
  name: 'modif_bank_detail_list',
  queryPath: 'ap/modif_bank_detail_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Smodel' 
    },
    { 
      name: 'smodif', 
      label: 'Smodif' 
    },
    { 
      name: 'sbankdetail', 
      label: 'Sbankdetail' 
    }
  ],
  filters: [
    { 
      name: 'smodel', 
      type: 'text' 
    },
    { 
      name: 'smodif', 
      type: 'text' 
    },
    { 
      name: 'sbankdetail', 
      type: 'text' 
    }
  ],
  searchFields: ['smodif', 'sbankdetail'],
  requiredFields: ['id', 'model_id', 'modification_id', 'smodif', 'idbankdetail', 'sbankdetail'],
  extraColumns: ['id', 'model_id', 'modification_id', 'idbankdetail'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};

export default modifBankDetailListConfig;
