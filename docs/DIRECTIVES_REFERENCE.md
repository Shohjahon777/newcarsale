# Biruni Directives Reference

This document provides a comprehensive reference for all Biruni directives and their React/Next.js equivalents.

## Grid Directives

### b-grid

Main data grid directive.

**Biruni:**
```html
<b-grid name="table" 
        required="id, name, code" 
        on-dblclick="onDblclick(row)" 
        on-check="onCheck(checked)"
        search="name, code" 
        searchable 
        extra-columns="id, created_on"
        sticky>
  <b-row>
    <b-col name="name" size="6" />
    <b-col name="code" size="4" />
    <b-col name="state_name" as-html="state_html" size="2" />
  </b-row>
  
  <b-extra-columns>
    <b-col name="id" />
    <b-col name="created_on" />
  </b-extra-columns>
  
  <b-action>
    <button ng-click="edit(row)" ng-if="fi.edit">{{ fi.edit.title }}</button>
    <button ng-click="deleteOne(row)" ng-if="fi.delete">{{ fi.delete.title }}</button>
  </b-action>
  
  <b-filter name="state" directive="equal" />
  <b-filter name="region_id" decorate-with="region_name" />
</b-grid>
```

**React:**
```tsx
<EnterpriseGrid
  schema={{
    name: 'table',
    queryPath: 'ap/dealers',
    columns: [
      { name: 'name', label: 'Name', size: 6 },
      { name: 'code', label: 'Code', size: 4 },
      { name: 'state_name', label: 'Status', size: 2, render: renderStatusBadge },
    ],
    extraColumns: ['id', 'created_on'],
    filters: [
      { name: 'state', directive: 'equal' },
      { name: 'region_id', decorateWith: 'region_name' },
    ],
    searchFields: ['name', 'code'],
    onDblClick: 'edit',
    stickyHeader: true,
  }}
  fi={fi}
  onSelectionChange={setSelectedRows}
/>
```

### b-col

Column definition within b-grid.

**Attributes:**
| Attribute | Description | React Mapping |
|-----------|-------------|---------------|
| `name` | Column field name | `column.name` |
| `size` | Column width (1-24 grid) | `column.size` |
| `as-html` | Render as HTML from field | `column.render` |
| `sortable` | Enable sorting (default true) | `column.sortable` |
| `filterable` | Enable filtering | `column.filterable` |
| `searchable` | Include in search | `column.searchable` |

### b-action

Row action buttons (visible in each row).

**Biruni:**
```html
<b-action>
  <button ng-click="view(row)" ng-if="fi.view">{{ fi.view.title }}</button>
  <button ng-click="edit(row)" ng-if="fi.edit">{{ fi.edit.title }}</button>
  <button ng-click="deleteOne(row)" ng-if="fi.delete">{{ fi.delete.title }}</button>
</b-action>
```

**React:**
```tsx
// Via schema
schema.actions = {
  view: { label: 'View', onClick: (row) => view(row) },
  edit: { label: 'Edit', onClick: (row) => edit(row) },
  delete: { label: 'Delete', onClick: (row) => deleteOne(row), confirm: true },
};

// Via RowActions component
<RowActions fi={fi} row={row} onView={view} onEdit={edit} onDelete={deleteOne} />
```

### b-filter

Filter definition for grid.

**Biruni:**
```html
<b-filter name="state" directive="equal" />
<b-filter name="name" />
<b-filter name="region_id" decorate-with="region_name" />
<b-filter name="created_date" directive="range" type="date" />
```

**Directives:**
| Directive | Description |
|-----------|-------------|
| `equal` | Exact match |
| `like` | Contains (default) |
| `range` | Date/number range |
| `in` | Multiple values |

### b-grid-controller

Grid toolbar with pagination, search, and settings.

**Biruni:**
```html
<b-grid-controller name="table" />
```

**React:**
Built into `<EnterpriseGrid />` component via `<GridToolbar />`.

---

## Form Input Directives

### b-input (Lookup)

Autocomplete/typeahead input.

**Biruni:**
```html
<b-input name="dealers" 
         model="d.dealer_name | name" 
         model-key="d.dealer_id | dealer_id" 
         delete-icon 
         required-key>
  <div class="sg-cell col-sm-24">{{ row.name }} ({{ row.code }})</div>
</b-input>
```

**React:**
```tsx
<FormLookup
  name="dealer_id"
  label="Dealer"
  queryPath="ap/dealers"
  placeholder="Search dealers..."
  required
  clearable
  showCode
/>
```

### b-input-multiple

Multi-select with tags.

**Biruni:**
```html
<b-input-multiple name="colors" 
                  model="d.colors" 
                  model-key="d.color_ids">
  <div class="sg-cell">{{ row.name }}</div>
</b-input-multiple>
```

**React:**
```tsx
<FormMultiSelect
  name="colors"
  label="Colors"
  queryPath="ap/colors"
  placeholder="Select colors..."
  maxSelections={5}
/>
```

### b-date-picker

Date selection.

**Biruni:**
```html
<b-date-picker model="d.birth_date" placeholder="Select date" />
```

**React:**
```tsx
<FormDatePicker
  name="birth_date"
  label="Birth Date"
  placeholder="Select date"
  displayFormat="dd.MM.yyyy"
  valueFormat="yyyy-MM-dd"
/>
```

### b-editor

Rich text editor.

**Biruni:**
```html
<b-editor model="d.description" height="200" />
```

**React:**
```tsx
<FormRichTextEditor
  name="description"
  label="Description"
  height={200}
  toolbar={{ formatting: true, lists: true, links: true }}
/>
```

### ngf-select

File upload.

**Biruni:**
```html
<button ngf-select="uploadPhoto($files)" 
        accept="image/*" 
        ngf-multiple="false">
  Upload Photo
</button>
```

**React:**
```tsx
<FormFileUpload
  name="photo"
  label="Photo"
  accept="image/*"
  multiple={false}
  showPreview
  onUpload={uploadFiles}
/>
```

---

## Structural Directives

### ng-if / ng-show / ng-hide

Conditional rendering.

**Biruni:**
```html
<button ng-if="fi.add">Add</button>
<div ng-show="q.showFilters">...</div>
<div ng-hide="isLoading">...</div>
```

**React:**
```tsx
{fi.add && <button>Add</button>}
{showFilters && <div>...</div>}
{!isLoading && <div>...</div>}
```

### ng-repeat

List rendering.

**Biruni:**
```html
<tr ng-repeat="row in data">
  <td>{{ row.name }}</td>
</tr>
```

**React:**
```tsx
{data.map(row => (
  <tr key={row.id}>
    <td>{row.name}</td>
  </tr>
))}
```

### ng-click

Event handling.

**Biruni:**
```html
<button ng-click="save()">Save</button>
<button ng-click="edit(row)">Edit</button>
```

**React:**
```tsx
<button onClick={save}>Save</button>
<button onClick={() => edit(row)}>Edit</button>
```

---

## Translation Directive

### <t>

Translation element.

**Biruni:**
```html
<t>save</t>
<t p1="count">showing $1 items</t>
```

**React:**
```tsx
const { t } = useI18n();

<span>{t('save')}</span>
<span>{t('showing_items', { count })}</span>
```

---

## Special Directives

### b-map

Leaflet map integration.

**Biruni:**
```html
<b-map name="dealerMap" width="100%" height="400px" />
```

**React:**
```tsx
<MapComponent
  name="dealerMap"
  height={400}
  markers={markers}
  onMarkerClick={handleMarkerClick}
/>
```

### b-widget

Dashboard widget.

**Biruni:**
```html
<b-widget name="salesChart" type="column" data="chartData" />
```

**React:**
```tsx
<ChartComponent
  type="column"
  data={chartData}
  options={chartOptions}
/>
```

---

## Form Validation

### Required Fields

**Biruni:**
```html
<input ng-model="d.name" required />
<b-input name="region" model="d.region_name" model-key="d.region_id" required-key />
```

**React (react-hook-form):**
```tsx
// In schema/validation
const schema = z.object({
  name: z.string().min(1, 'Required'),
  region_id: z.number({ required_error: 'Required' }),
});

// In component
<FormInput name="name" required />
<FormLookup name="region_id" required />
```

### Custom Validation

**Biruni:**
```javascript
if (page.valid(scope.modal)) {
  // proceed
}
```

**React:**
```tsx
const { handleSubmit, formState: { isValid } } = useForm();

// or with useFormLogic
const { validateForm, isValid } = useFormLogic({ validate });
```

---

## Quick Reference Table

| Biruni | React/Next.js | Component/Hook |
|--------|---------------|----------------|
| `b-grid` | `<EnterpriseGrid />` | EnterpriseGrid |
| `b-col` | Column config | GridSchema.columns |
| `b-action` | Visible row buttons | RowActions |
| `b-filter` | Filter config | GridSchema.filters |
| `b-grid-controller` | Grid toolbar | GridToolbar |
| `b-input` (lookup) | `<FormLookup />` | FormLookup |
| `b-input-multiple` | `<FormMultiSelect />` | FormMultiSelect |
| `b-date-picker` | `<FormDatePicker />` | FormDatePicker |
| `b-editor` | `<FormRichTextEditor />` | FormRichTextEditor |
| `ngf-select` | `<FormFileUpload />` | FormFileUpload |
| `ng-if="fi.xxx"` | `<PermissionButton />` | PermissionButton |
| `<t>` | `t()` function | useI18n |
| `page.query()` | `useQueryBuilder()` | useQueryBuilder |
| `page.ctrl()` | Custom hook | useFormLogic |
| `fi` object | `useFormInterface()` | useFormInterface |
| Modal pattern | `<Modal />` | Modal |
