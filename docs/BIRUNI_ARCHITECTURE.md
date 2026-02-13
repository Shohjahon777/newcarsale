# Biruni Framework Architecture

## Overview

Biruni is a custom AngularJS-based framework used in the legacy CRM/ERP system. This document provides a technical reference for understanding the framework's architecture, patterns, and conventions.

## Core Concepts

### 1. Page Lifecycle

Every Biruni page follows a specific lifecycle:

```
HTML Load → Script Parsing → page.init() → page.ctrl() → Template Rendering → User Interaction
```

#### page.init(callback)

Executed before the controller. Used for:
- Loading initial data
- Setting up queries
- Defining model structure

```javascript
page.init(function(scope, bQuery) {
  var q = page.query('dealers');
  q.column(['id', 'name', 'code']);
  q.sort(['name']);
});
```

#### page.ctrl(callback, options)

Main controller function. Receives:
- `scope` - AngularJS scope
- `fi` - Form Interface (permissions object)
- Additional injected services

```javascript
page.ctrl(function(scope, fi, $timeout, t) {
  var d = {};  // Form data
  var q = {};  // View/query state
  
  scope.d = d;
  scope.q = q;
}, autoscope);
```

The `autoscope` option automatically exposes all local functions to the scope.

### 2. Query System

Biruni uses a declarative query builder pattern:

```javascript
// Define a query
var t = page.query('ap/dealers');
t.column(['id', 'name', 'code', 'state']);
t.filter(['state', 'A']);           // Filter: state = 'A'
t.sort(['name']);                   // Sort by name ascending
t.sort(['name', 'd']);              // Sort by name descending
t.limit(20);                        // Page size
t.searchFields(['name', 'code']);   // Searchable fields

// Execute
t.fetch();  // or t.fetch(callback)

// Access results
var data = t.result().data;
var count = t.result().count;
```

### 3. Form Interface (fi)

The `fi` object is a server-driven permission system. It defines which actions a user can perform on a form.

**Structure from Server:**
```javascript
fi.actions = [
  ['add', 'Добавить', 'ap/dealer$add', 'dialog'],
  ['edit', 'Редактировать', 'ap/dealer$edit', 'dialog'],
  ['delete', 'Удалить', 'ap/dealer$delete', 'post'],
  ['view', 'Просмотр', 'ap/dealer$view', 'page'],
  ['custom_action', 'Custom', 'ap/dealer$custom', 'confirm'],
];
```

**Usage in HTML:**
```html
<button ng-if="fi.add" ng-click="add()">{{ fi.add.title }}</button>
<button ng-if="fi.edit" ng-click="edit(row)">{{ fi.edit.title }}</button>
<button ng-if="fi.delete" ng-click="deleteOne(row)">{{ fi.delete.title }}</button>
```

**Action Types:**
| Type | Description |
|------|-------------|
| `page` | Navigate to a new page |
| `dialog` | Open a modal dialog |
| `post` | Make an API call |
| `confirm` | Show confirmation before action |
| `download` | Download a file |

### 4. Data Patterns

#### d (Data Object)
Contains form field values for editing/creating:

```javascript
d = {
  name: '',
  code: '',
  state: 'A',
  region_id: null,
};
```

#### q (Query/View State)
Contains view-related state:

```javascript
q = {
  checked: null,    // Selection state from grid
  showModal: false,
  filterDate: null,
};
```

## Directory Structure

```
carsale/
├── page/
│   ├── form/           # HTML templates
│   │   ├── ap/         # Application module
│   │   ├── core/       # Core module (auth, users, settings)
│   │   └── prt/        # Property module
│   └── lang/           # Translations
│       ├── ru/         # Russian
│       ├── en/         # English
│       └── uz/         # Uzbek
├── assets/
│   └── biruni/
│       ├── biruni.js   # Core framework
│       └── biruni.css  # Core styles
└── docs/               # Documentation
```

## API Communication

### Request Format

All API requests use the Biruni format:

```javascript
{
  p: {
    // Query parameters
    column: ['id', 'name', 'code'],
    filter: [['state', 'A'], ['region_id', 5]],
    sort: [['name', 'a']],
    offset: 0,
    limit: 20,
  },
  d: {
    // Data payload for saves
    name: 'New Dealer',
    code: 'ND001',
  }
}
```

### Response Format

Table queries return:

```javascript
{
  count: 150,        // Total records
  data: [            // 2D array of values
    [1, 'Dealer A', 'DA001', 'A'],
    [2, 'Dealer B', 'DB001', 'A'],
  ]
}
```

## Factory Reference

### bPage
Main page controller factory. Provides:
- `page.query(path)` - Create query builder
- `page.init(fn)` - Initialize page
- `page.ctrl(fn, options)` - Define controller
- `page.title(str)` - Set page title
- `page.close(data)` - Close page/dialog
- `page.reload()` - Refresh data
- `page.alert(msg)` - Show alert
- `page.confirm(msg, fn)` - Show confirmation
- `page.valid(form)` - Validate form
- `page.touch(form)` - Mark form touched
- `page.untouch(form)` - Reset form touch state

### bFrame
Multi-page frame management:
- `bFrame.pages` - Array of open pages
- `bFrame.open(path, params)` - Open new page
- `bFrame.close()` - Close current page

### bQuery
Query builder factory:
- `.column(arr)` - Set columns
- `.filter(arr)` - Add filter
- `.sort(arr)` - Set sort
- `.limit(n)` - Set page size
- `.offset(n)` - Set offset
- `.param(obj)` - Set parameters
- `.fetch()` - Execute query
- `.result()` - Get results

### bGrid
Grid factory for data tables:
- Grid state management
- Column configuration
- Selection handling
- Pagination

### bStorage
localStorage wrapper:
- `bStorage.json(key, value)` - Get/set JSON
- Persistence for grid settings

## Translation System

### t() Function

Translation function supporting parameters:

```javascript
var tDelete = t('delete row $1?');
tDelete(row.name);  // "delete row Dealer A?"

var tMulti = t('$1 of $2 selected');
tMulti(5, 100);  // "5 of 100 selected"
```

### <t> Element

HTML translation element:

```html
<t>save</t>
<t p1="q.count">showing $1 records</t>
```

## Modal Pattern

```javascript
// Open modal
var modal = page.$content.find('form[name=modal] > .modal');
$timeout(function() { modal.modal('show'); });

// Close modal
modal.modal('hide');
```

## Common Patterns

### CRUD Operations

```javascript
function add() {
  page.untouch(scope.modal);
  d.action = fi.add;
  d.data = { state: 'A' };
  d.title = t('adding')();
  modal.modal('show');
}

function edit(row) {
  page.untouch(scope.modal);
  d.action = fi.edit;
  d.data = angular.copy(row);
  d.title = t('editing')();
  modal.modal('show');
}

function save() {
  if (page.valid(scope.modal)) {
    d.action(d.data).then(function(result) {
      page.isDialog() ? page.close(result) : page.reload();
    }, page.alert);
  }
}

function deleteOne(row) {
  page.confirm(t('delete row $1?')(row.name), function() {
    fi.delete({ ids: row.id }).then(page.reload, page.alert);
  });
}

function deleteMany() {
  page.confirm(t('delete $1 row(s)?')(q.checked.size), function() {
    fi.delete({ ids: _.pluck(q.checked.rows(), 'id') })
      .then(page.reload, page.alert);
  });
}
```

### Grid Selection Handler

```javascript
function onCheck(checked) {
  q.checked = checked;
  // checked.has - boolean, has selections
  // checked.size - number of selections
  // checked.rows() - array of selected rows
}

function onDblclick(row) {
  fi.edit ? edit(row) : (fi.view ? fi.view(row) : null);
}
```

## Next.js Mapping

| Biruni | Next.js |
|--------|---------|
| `page.init()` | Server Component data fetching |
| `page.ctrl()` | Client Component + hooks |
| `page.query()` | `useQueryBuilder()` hook |
| `fi` object | `useFormInterface()` hook |
| `d` (data) | `useState` / `useFormLogic` |
| `q` (query state) | `useState` / context |
| `b-grid` | `<EnterpriseGrid />` |
| `b-input` | `<FormLookup />` |
| `t()` | `useI18n().t()` |
| `modal` | `<Modal />` component |
| `ng-if="fi.xxx"` | `<PermissionButton />` |
