/**
 * Property List Configuration
 * 
 * @module prt
 * @form property_list
 * @pageType list
 * @manual true - Contains custom logic
 */

import type { GridSchema } from '@/types';

// ============================================================================
// Entity Interface
// ============================================================================

export interface Property {
  id: number;
  scode: string;
  sname: string;
  sshortname?: string;
  sfactorynum?: string;
  idpropertytype: number;
  propertytype_hl?: string;
  idtakingtype: number;
  idtakingtype_hl?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const propertyListConfig: GridSchema<Property> = {
  name: 'property_list',
  queryPath: 'prt/property_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Код', 
      width: 100, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sname', 
      label: 'Название', 
      width: 200, 
      sortable: true, 
      searchable: true 
    },
    { 
      name: 'sshortname', 
      label: 'Краткое название', 
      width: 150, 
      searchable: true 
    },
    { 
      name: 'sfactorynum', 
      label: 'Заводской номер', 
      width: 130, 
    },
    { 
      name: 'propertytype_hl', 
      label: 'Тип', 
      width: 150,
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Способ получения', 
      width: 150,
    },
  ],
  filters: [
    { name: 'id', type: 'equal', extra: true },
    { name: 'scode', type: 'text' },
    { name: 'sname', type: 'text' },
    { name: 'sshortname', type: 'text' },
    { name: 'sfactorynum', type: 'text' },
    { name: 'idpropertytype', type: 'select', decorateWith: 'propertytype_hl' },
    { name: 'idtakingtype', type: 'select', decorateWith: 'idtakingtype_hl' },
  ],
  searchFields: ['scode', 'sname', 'sshortname'],
  requiredFields: ['id', 'scode', 'sname', 'sshortname', 'sfactorynum', 'propertytype_hl', 'idpropertytype', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idpropertytype', 'idtakingtype'],
  defaultSort: ['sname'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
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
        id: 'print',
        label: 'Печать',
        permission: 'fi.print',
        onClick: (row) => console.log('Print property:', row.id),
      },
    ],
  },
};

export default propertyListConfig;
