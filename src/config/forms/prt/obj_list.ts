/**
 * Obj List Configuration
 * 
 * @module prt
 * @form obj_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\prt\obj_list.html
 * @generatedAt 2026-02-09T10:44:11.798Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Obj {
  id: number;
  sshortname?: string;
  sfactorynum?: string;
  sCode?: string;
  idProperty_hl?: string;
  sShortName?: string;
  sFactoryNum?: string;
  idPlacement_hl?: string;
  idRespPerson_hl?: string;
  idTakingType_hl?: string;
  idStateAccountancy_hl?: string;
  propertytype_hl?: string;
  nQty?: string;
  idproperty?: string;
  idproperty_hl?: string;
  idplacement?: string;
  idplacement_hl?: string;
  idrespperson?: string;
  idrespperson_hl?: string;
  idstateaccountancy?: string;
  idstateaccountancy_hl?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const objListConfig: GridSchema<Obj> = {
  name: 'obj_list',
  queryPath: 'prt/obj_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'idProperty_hl', 
      label: 'IdProperty Hl' 
    },
    { 
      name: 'sShortName', 
      label: 'SShortName' 
    },
    { 
      name: 'sFactoryNum', 
      label: 'SFactoryNum' 
    },
    { 
      name: 'idPlacement_hl', 
      label: 'IdPlacement Hl' 
    },
    { 
      name: 'idRespPerson_hl', 
      label: 'IdRespPerson Hl' 
    },
    { 
      name: 'idTakingType_hl', 
      label: 'IdTakingType Hl' 
    },
    { 
      name: 'idStateAccountancy_hl', 
      label: 'IdStateAccountancy Hl' 
    },
    { 
      name: 'propertytype_hl', 
      label: 'Propertytype Hl' 
    },
    { 
      name: 'nQty', 
      label: 'NQty' 
    }
  ],
  filters: [
    { 
      name: 'idproperty', 
      type: 'text',
      decorateWith: 'idproperty_hl' 
    },
    { 
      name: 'idplacement', 
      type: 'text',
      decorateWith: 'idplacement_hl' 
    },
    { 
      name: 'idrespperson', 
      type: 'text',
      decorateWith: 'idrespperson_hl' 
    },
    { 
      name: 'idstateaccountancy', 
      type: 'text',
      decorateWith: 'idstateaccountancy_hl' 
    },
    { 
      name: 'sshortname', 
      type: 'text' 
    },
    { 
      name: 'sfactorynum', 
      type: 'text' 
    }
  ],
  requiredFields: ['id', 'sshortname', 'sfactorynum'],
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
    row: [
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      }
    ],
  },
};

export default objListConfig;
