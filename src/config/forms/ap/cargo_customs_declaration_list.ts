/**
 * CargoCustomsDeclaration List Configuration
 * 
 * @module ap
 * @form cargo_customs_declaration_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\cargo_customs_declaration_list.html
 * @generatedAt 2026-02-09T10:43:28.973Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface CargoCustomsDeclaration {
  id: number;
  sname?: string;
  ddate?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const cargoCustomsDeclarationListConfig: GridSchema<CargoCustomsDeclaration> = {
  name: 'cargo_customs_declaration_list',
  queryPath: 'ap/cargo_customs_declaration_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname', 'ddate'],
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
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};

export default cargoCustomsDeclarationListConfig;
