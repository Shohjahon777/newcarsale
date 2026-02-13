/**
 * Invoice List Configuration
 *
 * Auto-generated from: carsale/page/form/ap/invoice_list.html
 *
 * @module ap
 * @form invoice_list
 * @pageType list
 */

import type { GridSchema } from '@/types';

export interface Invoice {
  id: number;
  sname: string;
  ddate: string;
}

export const invoiceListConfig: GridSchema<Invoice> = {
  name: 'invoice_list',
  queryPath: 'ap/invoice_list&table',
  columns: [
    { name: 'sname', label: 'Название', width: 300, sortable: true, searchable: true },
    { name: 'ddate', label: 'Дата', width: 120, sortable: true, format: 'date' },
  ],
  filters: [
    { name: 'sname', type: 'text' },
    { name: 'ddate', type: 'date' },
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname', 'ddate'],
  extraColumns: ['id'],
  defaultSort: ['ddate', 'sname'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  actions: {
    add: { label: 'Добавить' },
    edit: { label: 'Редактировать' },
    delete: { label: 'Удалить', confirm: true },
  },
  getRowId: (row) => row.id,
};

export default invoiceListConfig;
