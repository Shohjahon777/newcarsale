# How to Add New Pages

This guide explains how to add new pages to the application using our reusable components and patterns.

## Page Types

We support 4 main page types:

1. **List Pages** - Tables with data grids
2. **Form Pages** - Create/edit forms
3. **View Pages** - Read-only detail views
4. **Dashboard Pages** - Custom dashboards with metrics

---

## 1. Adding a List Page

### Option A: Using Form Registry (Recommended)

1. **Add your grid config to `src/config/formRegistry.tsx`:**

```tsx
export interface Color {
  color_id: number;
  name: string;
  code: string;
  state: string;
  state_name: string;
}

export const colorListConfig: GridSchema<Color> = {
  name: 'color_list',
  queryPath: 'ap/color$list',
  columns: [
    { name: 'code', label: 'Код', width: 100, sortable: true, searchable: true },
    { name: 'name', label: 'Название', width: 200, sortable: true, searchable: true },
    { 
      name: 'state_name', 
      label: 'Статус', 
      width: 120, 
      render: (row) => renderStatusBadge(row, (row as Color).state) 
    },
  ],
  filters: [
    { name: 'name', label: 'Название', type: 'text' },
    { name: 'state', label: 'Статус', type: 'select', options: STATE_OPTIONS },
  ],
  defaultSort: ['name'],
  defaultLimit: 25,
  getRowId: (row) => row.color_id,
};

// Don't forget to register it:
export const FORM_REGISTRY: Record<string, GridSchema<unknown>> = {
  // ...existing forms
  'ap/color_list': colorListConfig as GridSchema<unknown>,
};
```

2. **Access the page at:** `/form/ap/color_list`

### Option B: Using the HTML Parser

Run the parser to auto-generate configs from legacy HTML:

```bash
npx ts-node scripts/parse-html-forms.ts --file color_list.html
```

---

## 2. Adding a Form Page (Create/Edit)

### Step 1: Create the Zod Schema

```tsx
// src/app/(dashboard)/color/schema.ts
import { z } from 'zod';

export const colorSchema = z.object({
  color_id: z.number().optional(),
  code: z.string().min(1, 'Code is required').max(10),
  name: z.string().min(1, 'Name is required').max(100),
  state: z.enum(['A', 'P']).default('A'),
});

export type ColorFormData = z.infer<typeof colorSchema>;
```

### Step 2: Create the Form Page

```tsx
// src/app/(dashboard)/color/[id]/page.tsx
'use client';

import { FormPageTemplate, FormCard, FormGrid } from '@/components/templates';
import { FormInput, FormSelect } from '@/components/ui';
import { colorSchema, ColorFormData } from '../schema';

const config = {
  title: 'Цвет',
  fetchPath: 'ap/color$list',
  savePath: 'ap/color$save',
  schema: colorSchema,
  defaultValues: {
    code: '',
    name: '',
    state: 'A' as const,
  },
  successRedirect: '/form/ap/color_list',
};

export default function ColorFormPage() {
  return (
    <FormPageTemplate<typeof colorSchema> config={config}>
      {(form, mode) => (
        <FormCard title="Основные данные">
          <FormGrid columns={2}>
            <FormInput 
              name="code" 
              label="Код" 
              required 
              disabled={mode === 'edit'}
            />
            <FormInput 
              name="name" 
              label="Название" 
              required 
            />
            <FormSelect
              name="state"
              label="Статус"
              options={[
                { value: 'A', label: 'Активен' },
                { value: 'P', label: 'Неактивен' },
              ]}
            />
          </FormGrid>
        </FormCard>
      )}
    </FormPageTemplate>
  );
}
```

### Step 3: Add Route for New Records

```tsx
// src/app/(dashboard)/color/new/page.tsx
export { default } from '../[id]/page';
```

---

## 3. Adding a View Page (Read-only)

```tsx
// src/app/(dashboard)/order/[id]/view/page.tsx
'use client';

import { ViewPageTemplate, ViewCard, ViewGrid, ViewField, ViewSection } from '@/components/templates';

interface Order {
  order_id: number;
  order_number: string;
  client_name: string;
  total: number;
  state_name: string;
  created_at: string;
}

const config = {
  title: (data: Order) => `Заказ #${data.order_number}`,
  fetchPath: 'ap/order$list',
  idField: 'order_id',
  showEdit: true,
  showPrint: true,
};

export default function OrderViewPage() {
  return (
    <ViewPageTemplate<Order> config={config}>
      {(data) => (
        <>
          <ViewSection title="Основная информация">
            <ViewGrid columns={3}>
              <ViewField label="Номер заказа" value={data.order_number} />
              <ViewField label="Клиент" value={data.client_name} />
              <ViewField label="Дата" value={data.created_at} />
              <ViewField label="Статус" value={data.state_name} />
              <ViewField label="Сумма" value={`${data.total.toLocaleString()} сум`} />
            </ViewGrid>
          </ViewSection>
          
          {/* Add more sections as needed */}
        </>
      )}
    </ViewPageTemplate>
  );
}
```

---

## 4. Complex Forms with Tabs

For forms with multiple tabs (like the Order page):

```tsx
import { Tabs, TabItem } from '@/components/ui';
import { FormPageTemplate, FormCard } from '@/components/templates';

export default function OrderFormPage() {
  const tabs: TabItem[] = [
    {
      id: 'main',
      label: 'Основное',
      content: <MainInfoTab />,
    },
    {
      id: 'items',
      label: 'Позиции',
      content: <ItemsTab />,
    },
    {
      id: 'payments',
      label: 'Оплаты',
      content: <PaymentsTab />,
    },
  ];

  return (
    <FormPageTemplate config={config}>
      {(form) => (
        <Tabs items={tabs} variant="underline" />
      )}
    </FormPageTemplate>
  );
}
```

---

## 5. Using Lookups (Autocomplete)

For search dropdowns that fetch from API:

```tsx
import { FormLookup } from '@/components/ui';

<FormLookup
  name="dealer"
  label="Дилер"
  queryPath="ap/dealer$lookup"
  displayField="name"
  showCode
  required
/>
```

With cascading lookups (parent-child):

```tsx
<FormLookup
  name="region"
  label="Регион"
  queryPath="core/region$lookup"
/>

<FormLookup
  name="city"
  label="Город"
  queryPath="core/city$lookup"
  parentField="region_id"
  parentValue={form.watch('region')?.id}
/>
```

---

## 6. Adding to Form Registry

After creating any form, add the navigation entry to the sidebar or menu:

1. The menu is generated from the session data (`core/m$session`)
2. For custom pages, ensure the path matches the menu definition
3. Update the form registry if it's a list page

---

## Quick Reference: Available Components

### Form Fields
- `FormInput` - Text input
- `FormNumber` - Number with +/- controls
- `FormSelect` - Dropdown select
- `FormLookup` - API-powered autocomplete
- `FormDatePicker` - Date picker
- `FormTextarea` - Multiline text
- `FormCheckbox` - Checkbox
- `FormRadioGroup` - Radio buttons
- `FormSwitch` - Toggle switch
- `FormFileUpload` - File upload with drag & drop

### Layout Components
- `FormCard` - Card container with title
- `FormGrid` - Responsive grid (1-4 columns)
- `FormSection` - Section with title
- `ViewCard` - Card for view pages
- `ViewGrid` - Grid for fields
- `ViewField` - Label + value display

### Templates
- `FormPageTemplate` - Create/edit form pages
- `ViewPageTemplate` - Read-only detail pages

---

## Best Practices

1. **Always use Zod schemas** for validation
2. **Keep form configs** in separate files or registry
3. **Use templates** instead of building from scratch
4. **Follow naming conventions**: `entity_list`, `entity$save`, etc.
5. **Add TypeScript interfaces** for all entities
6. **Use FormGrid** for responsive layouts
7. **Group related fields** in FormCard or FormSection
