/**
 * TmcAgreement List Configuration
 * 
 * @module ap
 * @form tmc_agreement_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_agreement_list.html
 * @generatedAt 2026-02-09T10:43:29.076Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcAgreement {
  id: number;
  agreement?: string;
  contract?: string;
  agreement_date?: string;
  wtime?: string;
  utime?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcAgreementListConfig: GridSchema<TmcAgreement> = {
  name: 'tmc_agreement_list',
  queryPath: 'ap/tmc_agreement_list&table',
  columns: [
    { 
      name: 'agreement', 
      label: 'Agreement' 
    },
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'agreement_date', 
      label: 'Agreement Date' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'contract', 
      type: 'equal' 
    },
    { 
      name: 'agreement', 
      type: 'text' 
    }
  ],
  searchFields: ['contract', 'agreement'],
  requiredFields: ['id', 'agreement', 'contract', 'agreement_date', 'wtime'],
  extraColumns: ['id'],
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
  },
};

export default tmcAgreementListConfig;
