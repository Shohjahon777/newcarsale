# Adding New Forms and Menus

This guide explains how to add new list pages (tables), forms, and menus to the Next.js application.

---

## Quick Start

### Adding a Simple List Page

1. **Generate the form config** (if migrating from legacy):
   ```bash
   npx tsx scripts/parse-html-forms.ts --form=ap/new_entity_list
   ```

2. **Or create manually** at `src/config/forms/ap/new_entity_list.ts`:
   ```typescript
   import type { GridSchema } from '@/types';
   import { renderStatusBadge } from '../shared';

   export interface NewEntity {
     id: number;
     code?: string;
     name?: string;
     state?: string;
     state_name?: string;
   }

   export const newEntityListConfig: GridSchema<NewEntity> = {
     name: 'new_entity_list',
     queryPath: 'ap/new_entity_list&table',
     columns: [
       { name: 'code', label: 'Код', width: 80, sortable: true, searchable: true },
       { name: 'name', label: 'Название', width: 200, sortable: true, searchable: true },
       { name: 'state_name', label: 'Статус', width: 100, render: (row) => renderStatusBadge(row, row.state) },
     ],
     searchFields: ['code', 'name'],
     requiredFields: ['id', 'code', 'name'],
     defaultSort: ['name'],
     defaultLimit: 20,
     selectable: 'multi',
     onDblClick: 'edit',
     actions: {
       add: { label: 'Добавить', permission: 'fi.add' },
       edit: { label: 'Редактировать', permission: 'fi.edit' },
       delete: { label: 'Удалить', permission: 'fi.delete', confirm: true },
     },
   };

   export default newEntityListConfig;
   ```

3. **Register in module index** (`src/config/forms/ap/index.ts`):
   ```typescript
   export { newEntityListConfig } from './new_entity_list';
   
   // Add to apForms
   export const apForms = {
     // ... existing
     'new_entity_list': newEntityListConfig,
   };
   ```

4. **Add translations** for each language:
   - `public/locales/ru/ap/new_entity_list.json`
   - `public/locales/en/ap/new_entity_list.json`
   - `public/locales/uz/ap/new_entity_list.json`

5. **Add menu entry** in the backend (m$session configuration)

---

## Directory Structure

```
src/config/forms/
├── shared/                     # Shared renderers and utilities
│   ├── renderers.tsx          # Status badges, color swatches, etc.
│   └── index.ts
├── ap/                         # AP module
│   ├── dealer_list.ts         # Manual config (custom logic)
│   ├── color_list.ts          # Manual config
│   ├── bank_list.ts           # Generated config
│   └── index.ts               # Module registry
├── core/                       # Core module
│   ├── user_list.ts
│   ├── role_list.ts
│   └── index.ts
├── prt/                        # PRT module
│   ├── property_list.ts
│   └── index.ts
├── registry.ts                 # Central registry
└── index.ts                    # Main export

public/locales/
├── ru/                         # Russian
│   └── ap/
│       ├── dealer_list.json
│       └── color_list.json
├── en/                         # English
│   └── ap/
│       └── ...
└── uz/                         # Uzbek
    └── ap/
        └── ...
```

---

## Form Configuration Reference

### GridSchema Properties

| Property | Type | Description |
|----------|------|-------------|
| `name` | string | Unique form identifier |
| `queryPath` | string | API endpoint (e.g. `ap/dealer_list&table`) |
| `columns` | ColumnDef[] | Column definitions |
| `filters` | FilterDef[] | Filter definitions |
| `actions` | ActionsConfig | CRUD and row actions |
| `searchFields` | string[] | Fields for global search |
| `requiredFields` | string[] | Fields always fetched |
| `defaultSort` | string[] | Default sort (prefix with `-` for desc) |
| `defaultLimit` | number | Page size |
| `selectable` | 'none' \| 'single' \| 'multi' | Row selection mode |
| `onDblClick` | 'edit' \| 'view' \| function | Double-click behavior |
| `sticky` | boolean | Sticky header |
| `getRowId` | (row) => id | Row ID accessor |

### Column Definition

```typescript
{
  name: 'field_name',           // Field name in data
  label: 'Display Label',       // Column header
  width: 120,                   // Width in pixels
  sortable: true,               // Enable sorting
  searchable: true,             // Include in global search
  sortBy: 'other_field',        // Sort by different field
  hidden: true,                 // Hide by default
  align: 'right',               // Text alignment
  format: 'amount',             // Number formatting
  asHtml: true,                 // Render as HTML
  render: (row) => <Badge />,   // Custom renderer
}
```

### Filter Definition

```typescript
{
  name: 'status',               // Field to filter
  type: 'select',               // Filter type: text, select, multiselect, date, daterange
  decorateWith: 'status_name',  // Display field for select
  extra: true,                  // Extra filter (not shown by default)
  options: [...],               // Static options
}
```

### Actions Configuration

```typescript
actions: {
  add: {
    label: 'Добавить',
    permission: 'fi.add',
    modal: 'ap/dealer',        // Modal form path
  },
  edit: {
    label: 'Редактировать',
    permission: 'fi.edit',
  },
  delete: {
    label: 'Удалить',
    permission: 'fi.delete',
    confirm: true,              // Show confirmation
  },
  row: [                        // Row-level actions
    {
      id: 'audit',
      label: 'История',
      permission: 'fi.audit',
      onClick: (row) => openAudit(row.id),
    },
  ],
}
```

---

## Translation Files

### Format

```json
{
  "adding": "Добавить запись",
  "editing": "Редактировать запись",
  "delete $1 row(s)?": "Удалить $1 записей?",
  
  "table.code": "Код",
  "table.name": "Название",
  "table.state_name": "Статус"
}
```

### Conventions

- **Action labels**: `adding`, `editing`, `save`, `cancel`, `delete`, `close`
- **Table columns**: `table.{field_name}`
- **Confirmations**: Include `$1`, `$2` for parameters
- **Status labels**: `active`, `passive`, `state`

### Copy from Legacy

```bash
# Copy all translations for a module
npx tsx scripts/copy-translations.ts --module=ap

# Copy single form
npx tsx scripts/copy-translations.ts --form=ap/dealer_list

# List available translations
npx tsx scripts/copy-translations.ts --list
```

---

## Migrating from Legacy (AngularJS)

### Biruni to React Mapping

| Biruni | React/Next.js |
|--------|---------------|
| `b-grid` | `EnterpriseGrid` + `GridSchema` |
| `b-col` | `columns` array in schema |
| `b-filter` | `filters` array in schema |
| `b-input` (lookup) | `FormLookup` + `useLookup` |
| `page.query()` | `useQueryBuilder` |
| `fi.add/edit/delete` | `useCrud` hook |
| `page.init()` | `useEffect` |
| `page.ctrl()` | Component function body |
| `t()` translation | `useI18n().t()` |

### Migration Workflow

1. **Check if form has custom logic**:
   - Open legacy HTML file (e.g. `carsale/page/form/ap/dealer_list.html`)
   - Look for custom functions in `<script type="biruni">`
   - If simple CRUD, can be auto-generated
   - If complex logic, must be manual

2. **For simple forms** (no custom logic):
   ```bash
   # Generate config
   npx tsx scripts/parse-html-forms.ts --form=ap/simple_list
   
   # Copy translations
   npx tsx scripts/copy-translations.ts --form=ap/simple_list
   
   # Register in module index
   # Edit src/config/forms/ap/index.ts
   ```

3. **For complex forms** (custom logic):
   - Add to `scripts/generate-whitelist.json` `manualOnly` list
   - Create config manually with custom renderers/handlers
   - Port business logic to React hooks

### Naming Convention Differences

If legacy filename differs from menu URL:

1. Add mapping in `scripts/form-path-mapping.json`:
   ```json
   {
     "ap/account_reference": "ap/accaount_reference.html"
   }
   ```

2. Parser will read the mapped file but output canonical path

---

## Page Types

| Type | Pattern | Description |
|------|---------|-------------|
| List | `*_list.ts` | Data grid with CRUD |
| Edit | `*.ts` (no suffix) | Create/edit form |
| View | `*_view.ts` | Read-only detail |
| Audit | `*_audit.ts` | Change history |
| Dashboard | `dashboard.ts` | Widgets |

### Non-Grid Pages

For view/edit pages, create a custom page component:

```typescript
// src/app/(dashboard)/ap/dealer/[id]/page.tsx
'use client';

import { FormPageTemplate } from '@/components/templates';

export default function DealerEditPage({ params }: { params: { id: string } }) {
  return (
    <FormPageTemplate
      apiPath="ap/dealer"
      id={params.id}
      title="Редактирование дилера"
    >
      {/* Form fields */}
    </FormPageTemplate>
  );
}
```

---

## Troubleshooting

### Form not showing in menu
- Check that menu URL matches form path in registry
- Verify backend m$session returns the menu item for current filial

### Translations not loading
- Check file exists: `public/locales/{lang}/{module}/{form}.json`
- Check JSON syntax is valid
- Check browser network tab for 404s

### Parser errors
- Ensure legacy HTML has valid `<b-grid>` structure
- Check HTML file path matches expected location
- Add to mapping file if filename differs

### Type errors
- Regenerate types if columns changed
- Check entity interface matches data structure

---

## Best Practices

1. **One file per form** - Easier to maintain and review
2. **Keep custom logic minimal** - Most grids should be declarative
3. **Use shared renderers** - Status badges, colors, etc.
4. **Mirror legacy structure** - Same module/form names for consistency
5. **Test all three languages** - uz/en/ru translations
6. **Don't overwrite manual configs** - Use `--overwrite` only intentionally

---

---

## Complex Forms with Custom Logic

For forms like `order.html` that have 1000+ lines of custom business logic, **do NOT try to auto-generate**. Instead:

### 1. Create a Custom Hook

Create a hook that encapsulates all the form logic:

```typescript
// src/hooks/forms/ap/useOrderForm.ts
export function useOrderForm(options: UseOrderFormOptions) {
  const form = useFormLogic<OrderData>({
    apiPath: 'ap/order',
    validate: validateOrder,
    beforeSave: prepareOrderData,
  });

  // Cascading lookups
  const modelsLookup = useLookup({
    endpoint: 'ap/models',
    params: { dealer_id: form.data.dealer_id },
    enabled: !!form.data.dealer_id,
  });

  // Custom selection handlers
  const setModel = useCallback((row) => {
    form.setField('model_id', row.model_id);
    clearModificationData(); // Clear dependent fields
  }, []);

  // Business logic
  const validateTipContract = useCallback(() => {
    if (form.data.tip_contract === 'M') {
      // Complex validation rules...
    }
  }, [form.data]);

  return { form, modelsLookup, setModel, validateTipContract, ... };
}
```

### 2. Context-Specific Status Rendering

**Problem**: Same status code has different meanings:
- `'A'` = "Active" in `dealer_list` but "Archived" in `order_list`
- `'C'` = "Completed" in `order_list` but "Cancelled" in `order_history`

**Solution**: Use `createStatusRenderer()` with form-specific config:

```typescript
import { createStatusRenderer, ORDER_STATUS_COLORS } from '../shared';

// In your GridSchema:
columns: [
  {
    name: 'state_name',
    label: 'Статус',
    // Use order-specific status colors (A = Archived, not Active!)
    render: createStatusRenderer(ORDER_STATUS_COLORS, 'state'),
  },
]

// Or define custom config:
const MY_FORM_STATUSES = {
  'A': { label: 'Активен', bg: 'bg-green-500/10', text: 'text-green-400' },
  'X': { label: 'Отменен', bg: 'bg-red-500/10', text: 'text-red-400' },
};

columns: [
  {
    name: 'status_name',
    render: createStatusRenderer(MY_FORM_STATUSES, 'status'),
  },
]
```

### 3. Create Custom Page Component

For complex forms, create a dedicated page component:

```typescript
// src/app/(dashboard)/ap/order/new/page.tsx
'use client';

import { useOrderForm } from '@/hooks/forms/ap/useOrderForm';
import { FormLookup, FormInput, FormRadioGroup } from '@/components/ui/form';

export default function OrderNewPage() {
  const {
    form,
    q,
    lookups,
    setDealer,
    setModel,
    setModification,
    setColor,
    checkAddoption,
    ORDER_STATES,
  } = useOrderForm();

  return (
    <form onSubmit={form.save}>
      {/* Dealer selection */}
      <FormLookup
        label="Дилер"
        {...lookups.dealers}
        value={form.data.dealer_id}
        displayValue={q.dealer_name}
        onSelect={setDealer}
        required
      />

      {/* Model selection (depends on dealer) */}
      <FormLookup
        label="Модель"
        {...lookups.models}
        value={form.data.model_id}
        displayValue={q.model_name}
        onSelect={setModel}
        disabled={!form.data.dealer_id}
        required
      />

      {/* Add-options checkboxes */}
      {q.addoptions.map(opt => (
        <Checkbox
          key={opt.id}
          checked={opt.value === '1'}
          onChange={(e) => checkAddoption(opt.id, e.target.checked)}
          label={`${opt.name} (${opt.price2})`}
        />
      ))}

      {/* Price display */}
      <div>Итого: {q.price_total_str} сум</div>
    </form>
  );
}
```

### 4. File Organization for Complex Forms

```
src/
├── hooks/forms/
│   ├── useFormLogic.ts        # Base hook (d/q pattern)
│   ├── ap/
│   │   ├── useOrderForm.ts    # Order form logic
│   │   ├── useContractForm.ts
│   │   └── index.ts
│   └── index.ts
├── app/(dashboard)/
│   └── ap/
│       ├── order/
│       │   ├── new/page.tsx   # Create order
│       │   └── [id]/page.tsx  # Edit order
│       └── order_list/
│           └── page.tsx       # Order list (uses GridSchema)
```

### 5. Biruni → React Mapping for Complex Forms

| Biruni Pattern | React Equivalent |
|----------------|------------------|
| `var d = {}` | `const [data, setData] = useState({})` |
| `var q = {}` | `const [q, setQ] = useState({})` |
| `page.query('dealers')` | `useLookup({ endpoint: 'dealers', ... })` |
| `fi.save(d)` | `form.save()` |
| `page.post('&car_data', {...})` | `form.post('&car_data', {...})` |
| `scope.$watch('d.model_id', fn)` | `useEffect(() => {...}, [data.model_id])` |
| `page.confirm(msg, fn)` | Custom confirm dialog hook |
| `$timeout(fn)` | `setTimeout(fn, 0)` or `useEffect` |
| `_.pluck(arr, 'id')` | `arr.map(x => x.id)` |
| `angular.copy(obj)` | `{ ...obj }` or `structuredClone(obj)` |

---

## Related Documentation

- [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) - Full project overview
- [MIGRATION_NAMING_AND_LEGACY.md](MIGRATION_NAMING_AND_LEGACY.md) - Naming conventions
- [carsale/docs/biruni/](../../carsale/docs/biruni/) - Legacy framework docs
