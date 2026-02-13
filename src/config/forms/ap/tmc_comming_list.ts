/**
 * TmcComming List Configuration
 * 
 * @module ap
 * @form tmc_comming_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_comming_list.html
 * @generatedAt 2026-02-09T10:43:29.086Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcComming {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  fio?: string;
  wtime?: string;
  id_status_tmc?: string;
  name_rack?: string;
  CODE_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  ID_TMC_list?: string;
  total_amount?: string;
  serial_num_invoice?: string;
  invoice?: string;
  gtd?: string;
  tnved?: string;
  country?: string;
  count_type?: string;
  price?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcCommingListConfig: GridSchema<TmcComming> = {
  name: 'tmc_comming_list',
  queryPath: 'ap/tmc_comming_list&table',
  columns: [
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'serial_num_invoice', 
      label: 'Serial Num Invoice' 
    },
    { 
      name: 'CODE_', 
      label: 'CODE ' 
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
      name: 'gtd', 
      label: 'Gtd' 
    },
    { 
      name: 'tnved', 
      label: 'Tnved' 
    },
    { 
      name: 'country', 
      label: 'Country' 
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
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC' 
    },
    { 
      name: 'count_type', 
      label: 'Count Type' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'total_amount', 
      label: 'Total Amount' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'CODE_', 
      type: 'text' 
    },
    { 
      name: 'name_rack', 
      type: 'text' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    }
  ],
  searchFields: ['name_rack', 'name_tmc', 'name_status', 'name_store', 'invoice'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'fio', 'wtime', 'id_status_tmc', 'name_rack', 'CODE_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'ID_TMC_list', 'total_amount', 'serial_num_invoice', 'invoice', 'gtd', 'tnved', 'country', 'count_type', 'price'],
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
        id: 'linkreginvoice',
        label: 'linkreginvoice',
        permission: 'fi.linkreginvoice',
        onClick: (row) => console.log('linkreginvoice:', row.id),
      }
    ],
  },
};

export default tmcCommingListConfig;
