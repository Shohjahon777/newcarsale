/**
 * ShipmentType List Configuration
 * 
 * @module ap
 * @form shipment_type_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\shipment_type_list.html
 * @generatedAt 2026-02-09T10:43:29.059Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface ShipmentType {
  shipment_type_id: number;
  name?: string;
  code?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const shipmentTypeListConfig: GridSchema<ShipmentType> = {
  name: 'shipment_type_list',
  queryPath: 'ap/shipment_type_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'shipment_type_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['shipment_type_id', 'name', 'code'],
  extraColumns: ['shipment_type_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.shipment_type_id,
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
        onClick: (row) => console.log('audit:', row.shipment_type_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.shipment_type_id),
      }
    ],
  },
};

export default shipmentTypeListConfig;
