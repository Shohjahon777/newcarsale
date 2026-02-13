/**
 * DocMove List Configuration
 * 
 * @module prt
 * @form doc_move_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\prt\doc_move_list.html
 * @generatedAt 2026-02-09T10:44:11.792Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface DocMove {
  id: number;
  sCode?: string;
  dDate?: string;
  idOperationType_hl?: string;
  idPlacementFrom_hl?: string;
  idRespPersonFrom_hl?: string;
  idPlacementTo_hl?: string;
  idRespPersonTo_hl?: string;
  idPropertyType_hl?: string;
  idoperationtype?: string;
  idoperationtype_hl?: string;
  idplacementfrom?: string;
  idplacementfrom_hl?: string;
  idresppersonfrom?: string;
  idresppersonfrom_hl?: string;
  idplacementto?: string;
  idplacementto_hl?: string;
  idresppersonto?: string;
  idresppersonto_hl?: string;
  idpropertytype?: string;
  idpropertytype_hl?: string;
  scode?: string;
  sname?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const docMoveListConfig: GridSchema<DocMove> = {
  name: 'doc_move_list',
  queryPath: 'prt/doc_move_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'dDate', 
      label: 'DDate' 
    },
    { 
      name: 'idOperationType_hl', 
      label: 'IdOperationType Hl' 
    },
    { 
      name: 'idPlacementFrom_hl', 
      label: 'IdPlacementFrom Hl' 
    },
    { 
      name: 'idRespPersonFrom_hl', 
      label: 'IdRespPersonFrom Hl' 
    },
    { 
      name: 'idPlacementTo_hl', 
      label: 'IdPlacementTo Hl' 
    },
    { 
      name: 'idRespPersonTo_hl', 
      label: 'IdRespPersonTo Hl' 
    },
    { 
      name: 'idPropertyType_hl', 
      label: 'IdPropertyType Hl' 
    }
  ],
  filters: [
    { 
      name: 'idoperationtype', 
      type: 'text',
      decorateWith: 'idoperationtype_hl' 
    },
    { 
      name: 'idplacementfrom', 
      type: 'text',
      decorateWith: 'idplacementfrom_hl' 
    },
    { 
      name: 'idresppersonfrom', 
      type: 'text',
      decorateWith: 'idresppersonfrom_hl' 
    },
    { 
      name: 'idplacementto', 
      type: 'text',
      decorateWith: 'idplacementto_hl' 
    },
    { 
      name: 'idresppersonto', 
      type: 'text',
      decorateWith: 'idresppersonto_hl' 
    },
    { 
      name: 'idpropertytype', 
      type: 'text',
      decorateWith: 'idpropertytype_hl' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  requiredFields: ['id'],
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

export default docMoveListConfig;
