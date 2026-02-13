/**
 * TmcWriteOff List Configuration
 * 
 * @module ap
 * @form tmc_write_off_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_write_off_list.html
 * @generatedAt 2026-02-09T10:43:29.167Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcWriteOff {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  id_status_tmc?: string;
  utime?: string;
  retail_price?: string;
  total_retail_price?: string;
  fio?: string;
  name_rack?: string;
  code_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  id_store?: string;
  count_type?: string;
  wtime?: string;
  price?: string;
  name_type?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcWriteOffListConfig: GridSchema<TmcWriteOff> = {
  name: 'tmc_write_off_list',
  queryPath: 'ap/tmc_write_off_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'retail_price', 
      label: 'Retail Price' 
    },
    { 
      name: 'total_retail_price', 
      label: 'Total Retail Price' 
    }
  ],
  filters: [
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text',
      decorateWith: 'name_store' 
    },
    { 
      name: 'name_rack', 
      type: 'text',
      decorateWith: 'name_rack' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'name_type', 
      type: 'text',
      decorateWith: 'name_type',
      extra: true 
    }
  ],
  searchFields: ['code_', 'name_rack', 'name_tmc', 'name_status', 'name_store', 'Name_type'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'id_status_tmc', 'utime', 'retail_price', 'total_retail_price', 'fio', 'name_rack', 'code_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'id_store', 'count_type', 'wtime'],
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

export default tmcWriteOffListConfig;
