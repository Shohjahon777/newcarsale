/**
 * AgentDealer List Configuration
 * 
 * @module ap
 * @form agent_dealer_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\agent_dealer_list.html
 * @generatedAt 2026-02-09T10:43:28.967Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface AgentDealer {
  id: number;
  iddealer?: string;
  idagent?: string;
  sagentdealer?: string;
  sdealer?: string;
  sagent?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const agentDealerListConfig: GridSchema<AgentDealer> = {
  name: 'agent_dealer_list',
  queryPath: 'ap/agent_dealer_list&table',
  columns: [
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    },
    { 
      name: 'sdealer', 
      label: 'Sdealer' 
    },
    { 
      name: 'sagent', 
      label: 'Sagent' 
    }
  ],
  filters: [
    { 
      name: 'sdealer', 
      type: 'text' 
    },
    { 
      name: 'sagent', 
      type: 'text' 
    }
  ],
  searchFields: ['sagentdealer', 'sagent'],
  requiredFields: ['id', 'iddealer', 'idagent', 'sagentdealer', 'sdealer', 'sagent'],
  extraColumns: ['id', 'iddealer', 'idagent'],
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

export default agentDealerListConfig;
