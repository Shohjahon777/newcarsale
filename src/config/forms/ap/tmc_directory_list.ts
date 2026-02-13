/**
 * TmcDirectory List Configuration
 * 
 * @module ap
 * @form tmc_directory_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\tmc_directory_list.html
 * @generatedAt 2026-02-09T10:43:29.097Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface TmcDirectory {
  id: number;
  code_?: string;
  name_type?: string;
  id_store?: string;
  country?: string;
  code_a3?: string;
  ms_quant?: string;
  id_type?: string;
  id_mark?: string;
  marks?: string;
  name_?: string;
  price?: string;
  site_price?: string;
  site_state?: string;
  site_card_label?: string;
  site_card_label_uz?: string;
  tech_specifications_name?: string;
  tech_specifications_value?: number;
  tech_specifications_name_uz?: string;
  tech_specifications_value_uz?: string;
  features?: string;
  features_uz?: string;
  name_store?: string;
  name_rack?: string;
  id_rack?: string;
  state?: string;
  name_mark?: string;
  photo_sha?: string;
  cpu?: string;
  barcode?: string;
  oem?: string;
  guarantee?: string;
  moq?: string;
  state_name?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const tmcDirectoryListConfig: GridSchema<TmcDirectory> = {
  name: 'tmc_directory_list',
  queryPath: 'ap/tmc_directory_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_mark', 
      label: 'Name Mark' 
    },
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'country', 
      label: 'Country' 
    },
    { 
      name: 'ms_quant', 
      label: 'Ms Quant' 
    },
    { 
      name: 'price', 
      label: 'Price' 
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
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, row.state) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'name_type', 
      type: 'text' 
    },
    { 
      name: 'name_rack', 
      type: 'text' 
    },
    { 
      name: 'name_mark', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['code_', 'name_', 'name_type', 'name_mark'],
  requiredFields: ['id', 'code_', 'name_type', 'id_store', 'country', 'code_a3', 'ms_quant', 'id_type', 'id_mark', 'marks', 'name_', 'price', 'site_price', 'site_state', 'site_card_label', 'site_card_label_uz', 'tech_specifications_name', 'tech_specifications_value', 'tech_specifications_name_uz', 'tech_specifications_value_uz', 'features', 'features_uz', 'name_store', 'name_rack', 'id_rack', 'state', 'name_mark', 'photo_sha', 'cpu', 'barcode', 'oem', 'guarantee', 'moq'],
  extraColumns: ['id', 'id_type', 'id_rack', 'photo_sha', 'id_mark', 'cpu', 'oem', 'barcode', 'guarantee'],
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
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.id),
      },
      {
        id: 'link',
        label: 'link',
        permission: 'fi.link',
        onClick: (row) => console.log('link:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      },
      {
        id: 'template',
        label: 'template',
        permission: 'fi.template',
        onClick: (row) => console.log('template:', row.id),
      }
    ],
  },
};

export default tmcDirectoryListConfig;
