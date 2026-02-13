/**
 * TmcPromotion List Configuration
 * 
 * @module ap
 * @form tmc_promotion_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_promotion_list.html
 * @generatedAt 2026-02-09T10:43:29.132Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcPromotion {
  id: number;
  name?: string;
  duration?: string;
  begin_date?: string;
  end_date?: string;
  prepayment?: string;
  day_month_pay?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcPromotionListConfig: GridSchema<TmcPromotion> = {
  name: 'tmc_promotion_list',
  queryPath: 'ap/tmc_promotion_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'duration', 
      label: 'Duration' 
    },
    { 
      name: 'day_month_pay', 
      label: 'Day Month Pay' 
    },
    { 
      name: 'begin_date', 
      label: 'Begin Date' 
    },
    { 
      name: 'end_date', 
      label: 'End Date' 
    },
    { 
      name: 'prepayment', 
      label: 'Prepayment' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'prepayment', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'duration', 'prepayment'],
  requiredFields: ['id', 'name', 'duration', 'begin_date', 'end_date', 'prepayment', 'day_month_pay'],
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
    row: [
      {
        id: 'link',
        label: 'link',
        permission: 'fi.link',
        onClick: (row) => console.log('link:', row.id),
      },
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.id),
      }
    ],
  },
};

export default tmcPromotionListConfig;
