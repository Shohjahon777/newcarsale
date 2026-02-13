/**
 * SoapSap List Configuration
 * 
 * @module ap
 * @form soap_sap_list
 * @pageType list
 * @generated true
 * @generatedFrom D:\NewVersionCarsale\carsale\page\form\ap\soap_sap_list.html
 * @generatedAt 2026-02-09T10:43:29.063Z
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

export interface SoapSap {
  id: number;
  order_id?: number;
  url_sap?: string;
  par_xml_body?: string;
  user_soap?: string;
  password_soap?: string;
  state?: string;
  wtime?: string;
  utime?: string;
  xml_resp?: string;
  vin_code?: string;
}

// ============================================================================
// Grid Schema
// ============================================================================

export const soapSapListConfig: GridSchema<SoapSap> = {
  name: 'soap_sap_list',
  queryPath: 'ap/soap_sap_list&table',
  columns: [
    { 
      name: 'id', 
      label: 'Id' 
    },
    { 
      name: 'order_id', 
      label: 'Order Id' 
    },
    { 
      name: 'url_sap', 
      label: 'Url Sap' 
    },
    { 
      name: 'par_xml_body', 
      label: 'Par Xml Body' 
    },
    { 
      name: 'user_soap', 
      label: 'User Soap' 
    },
    { 
      name: 'password_soap', 
      label: 'Password Soap' 
    },
    { 
      name: 'state', 
      label: 'State' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime',
      sortBy: 'wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'xml_resp', 
      label: 'Xml Resp' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'par_xml_body', 
      type: 'text' 
    },
    { 
      name: 'xml_resp', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    }
  ],
  searchFields: ['par_xml_body', 'xml_resp'],
  requiredFields: ['id', 'order_id', 'url_sap', 'par_xml_body', 'user_soap', 'password_soap', 'state', 'wtime', 'utime', 'xml_resp', 'vin_code'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
  },
};

export default soapSapListConfig;
