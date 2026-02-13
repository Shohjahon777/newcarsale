# CarSale CRM - Next.js Migration Documentation

## Project Overview

This document provides comprehensive documentation of the migration from the legacy AngularJS/Tomcat application (DealerApps) to a modern Next.js application using React, TypeScript, and modern tooling.

---

## Table of Contents

1. [Technology Stack](#technology-stack)
2. [Project Structure](#project-structure)
3. [Completed Features](#completed-features)
4. [Architecture Decisions](#architecture-decisions)
5. [API Integration](#api-integration)
6. [Authentication System](#authentication-system)
7. [Enterprise Grid System](#enterprise-grid-system)
8. [Form Components](#form-components)
9. [Customization System](#customization-system)
10. [Login Page](#login-page)
11. [Remaining Work](#remaining-work)
12. [How to Add New Features](#how-to-add-new-features)

---

## Technology Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| Framework | Next.js 15 (App Router) | Server-side rendering, routing |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS 4 | Utility-first CSS |
| UI Components | shadcn/ui | Base component library |
| State Management | Zustand | Client-side global state |
| Server State | React Query (@tanstack/react-query) | API data fetching & caching |
| Forms | React Hook Form + Zod | Form handling & validation |
| Animations | Framer Motion | Smooth UI animations |
| Icons | Lucide React | Icon library |

---

## Project Structure

```
dealerapps-next/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── (auth)/              # Auth layout group
│   │   │   └── login/           # Login page
│   │   ├── (dashboard)/         # Dashboard layout group
│   │   │   ├── [...form]/       # Dynamic form pages
│   │   │   ├── dashboard/       # Main dashboard
│   │   │   └── layout.tsx       # Dashboard layout with sidebar
│   │   ├── globals.css          # Global styles & CSS variables
│   │   └── layout.tsx           # Root layout
│   │
│   ├── components/
│   │   ├── layout/              # Layout components
│   │   │   ├── Header.tsx       # Top navigation bar
│   │   │   ├── Sidebar.tsx      # Side navigation
│   │   │   ├── CustomizationPanel.tsx  # UI customization panel
│   │   │   └── LanguageDropdown.tsx    # Language switcher
│   │   ├── templates/           # Page templates
│   │   │   ├── FormPageTemplate.tsx    # Create/Edit form template
│   │   │   └── ViewPageTemplate.tsx    # View-only page template
│   │   └── ui/                  # Reusable UI components
│   │       ├── grid/            # Enterprise Grid components
│   │       │   ├── EnterpriseGrid.tsx
│   │       │   ├── GridToolbar.tsx
│   │       │   ├── GridHeader.tsx
│   │       │   ├── GridBody.tsx
│   │       │   ├── GridPagination.tsx
│   │       │   ├── FilterPanel.tsx
│   │       │   ├── ColumnManager.tsx
│   │       │   ├── RowActions.tsx
│   │       │   └── GridContext.tsx
│   │       ├── form/            # Form field components
│   │       │   ├── FormField.tsx
│   │       │   ├── FormInput.tsx
│   │       │   ├── FormSelect.tsx
│   │       │   ├── FormLookup.tsx
│   │       │   ├── FormDatePicker.tsx
│   │       │   ├── FormTextarea.tsx
│   │       │   ├── FormCheckbox.tsx
│   │       │   ├── FormRadioGroup.tsx
│   │       │   ├── FormSwitch.tsx
│   │       │   ├── FormNumber.tsx
│   │       │   └── FormFileUpload.tsx
│   │       ├── Modal.tsx
│   │       └── Tabs.tsx
│   │
│   ├── config/
│   │   ├── formRegistry.tsx     # Backward-compatible exports
│   │   ├── generated-forms.tsx  # DEPRECATED - single file output
│   │   └── forms/               # NEW: Modular form configs
│   │       ├── shared/          # Shared renderers (status badges, etc.)
│   │       ├── ap/              # AP module forms
│   │       │   ├── dealer_list.ts
│   │       │   ├── color_list.ts
│   │       │   └── index.ts
│   │       ├── core/            # Core module forms
│   │       │   ├── user_list.ts
│   │       │   ├── role_list.ts
│   │       │   └── index.ts
│   │       ├── prt/             # PRT module forms
│   │       │   ├── property_list.ts
│   │       │   └── index.ts
│   │       ├── registry.ts      # Central form registry
│   │       └── index.ts
│   │
│   ├── contexts/
│   │   └── AuthContext.tsx      # Authentication context
│   │
│   ├── hooks/
│   │   ├── useQueryBuilder.ts   # API query builder (replaces bQuery)
│   │   ├── useGridState.ts      # Grid UI state management
│   │   ├── useCrud.ts           # CRUD operations hook
│   │   ├── useLookup.ts         # Autocomplete/typeahead hook
│   │   └── usePageParams.ts     # URL parameter handling
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts        # API client (fetch wrapper)
│   │   │   └── auth.ts          # Authentication API calls
│   │   └── i18n/                # NEW: Internationalization
│   │       ├── provider.tsx     # I18n context provider
│   │       ├── types.ts         # Type definitions
│   │       └── index.ts
│   │
│   ├── stores/
│   │   ├── theme.ts             # Theme store
│   │   ├── language.ts          # Language/i18n store
│   │   ├── tabs.ts              # Pinned tabs store
│   │   └── customization.ts     # UI customization store
│   │
│   └── types/
│       ├── index.ts             # Common types
│       └── grid.ts              # Grid-related types
│
├── scripts/
│   ├── parse-html-forms.ts      # HTML to GridSchema parser (per-form)
│   ├── copy-translations.ts     # Copy legacy translations
│   ├── form-path-mapping.json   # Map canonical paths to legacy files
│   └── generate-whitelist.json  # Whitelist/manual-only forms
│
├── public/
│   └── locales/                 # Translation files (uz/en/ru)
│       ├── ru/{module}/{form}.json
│       ├── en/{module}/{form}.json
│       └── uz/{module}/{form}.json
│
├── docs/
│   ├── ADDING_FORMS_AND_MENUS.md      # How to add new forms
│   ├── MIGRATION_NAMING_AND_LEGACY.md # Naming conventions
│   └── PROJECT_DOCUMENTATION.md       # This file
│
└── next.config.ts               # Next.js config with rewrites
```

---

## Completed Features

### 1. Authentication System
- [x] Login with username/password (form-urlencoded)
- [x] Session management with automatic refresh
- [x] Session expiration detection
- [x] Filial (branch) switching
- [x] Demo mode for previewing the system
- [x] Protected routes with `useRequireAuth` hook

### 2. Dynamic Menu System
- [x] Menus loaded from `core/m$session` API response
- [x] Hierarchical menu structure with parent-child relationships
- [x] Collapsible sidebar with menu groups
- [x] Active state highlighting

### 3. Pinned Tabs System
- [x] Header navbar with pinnable tabs
- [x] Persistent across sessions (localStorage)
- [x] Quick access to frequently used pages

### 4. Enterprise Grid System
- [x] `EnterpriseGrid` component (replaces legacy `b-grid`)
- [x] Column sorting, filtering, searching
- [x] Pagination with page size selection
- [x] Column visibility management
- [x] Column reordering (drag & drop)
- [x] Row selection (single/multi)
- [x] Row actions (view, edit, delete)
- [x] Export to CSV/Excel
- [x] Filter presets (save/load)
- [x] Responsive design

### 5. Form Components
- [x] `FormInput` - Text input with icons, clearable
- [x] `FormSelect` - Dropdown with search
- [x] `FormLookup` - Autocomplete with API search
- [x] `FormDatePicker` - Date selection with calendar
- [x] `FormTextarea` - Multi-line with auto-resize
- [x] `FormCheckbox` - Checkbox with label
- [x] `FormRadioGroup` - Radio button group
- [x] `FormSwitch` - Toggle switch
- [x] `FormNumber` - Number input with +/- controls
- [x] `FormFileUpload` - Drag & drop file upload

### 6. Page Templates
- [x] `FormPageTemplate` - For create/edit pages
- [x] `ViewPageTemplate` - For read-only detail pages

### 7. UI Customization
- [x] Color presets (Purple, Blue, Green, Orange, etc.)
- [x] Custom primary/secondary colors
- [x] Sidebar styles (dark, light, gradient, glass)
- [x] Navbar styles (transparent, solid, blur)
- [x] Layout density (compact, comfortable, spacious)
- [x] Font scale adjustment
- [x] Border radius options
- [x] Background images/patterns
- [x] Animation toggle
- [x] Card and table styling options

### 8. Internationalization
- [x] Language switcher (RU, EN, UZ)
- [x] Language store with persistence
- [x] Ready for translation integration

### 9. Login Page
- [x] Stunning animated background with parallax
- [x] Feature showcase with auto-rotating tabs
- [x] Feature detail modals
- [x] Demo mode button
- [x] Help Center with onboarding guide
- [x] Floating help button
- [x] FAQ section
- [x] Contact support section

### 10. HTML Form Parser
- [x] Script to parse legacy HTML files
- [x] Auto-generates TypeScript interfaces
- [x] Auto-generates GridSchema configurations
- [x] Handles `b-grid`, `b-col`, `b-filter` directives

---

## Architecture Decisions

### API Payload Format
All API requests to the backend use this format:
```typescript
{
  p: { /* parameters: columns, filters, sort, pagination */ },
  d: { /* data: for POST/PUT operations */ }
}
```

### Login Payload
Login uses `application/x-www-form-urlencoded`:
```
login=username&password=password
```

### Request Headers
All authenticated requests include:
```
filial_id: <current_filial_id>
```

### State Management Strategy
| State Type | Solution |
|------------|----------|
| Server data | React Query |
| Auth state | React Context |
| UI preferences | Zustand (persisted) |
| Form state | React Hook Form |
| Grid UI state | Custom hook with localStorage |

---

## API Integration

### Base Configuration
```typescript
// next.config.ts
rewrites: [
  { source: '/b/:path*', destination: 'https://crm.carsale.uz/b/:path*' },
  { source: '/util/:path*', destination: 'https://crm.carsale.uz/util/:path*' },
]
```

### Key API Endpoints
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/b/core/s$logon` | POST | Login |
| `/b/core/s$logout` | POST | Logout |
| `/b/core/m$session` | POST | Get session data (user, menus, filials) |
| `/b/core/s$session_info` | POST | Check session validity |
| `/b/{module}/{form}&table` | POST | Query grid data |
| `/b/{module}/{form}&fi` | POST | Get single record for edit |
| `/b/{module}/{form}` | POST | Save/update record |

### API Client Functions
```typescript
import { apiClient } from '@/lib/api/client';

// Query data
const result = await apiClient.query<T>(path, params);

// Get single record
const record = await apiClient.edit<T>(path, id);

// Save record
await apiClient.save(path, id, data);

// Delete record
await apiClient.delete(path, id);

// Export to Excel
await apiClient.exportExcel(path, params, filename);
```

---

## Authentication System

### AuthContext API
```typescript
const {
  user,           // Current user object
  filial,         // Current filial
  filials,        // Available filials
  menus,          // User's menu items
  isAuthenticated,
  isLoading,
  isDemoMode,     // True if in demo mode
  login,          // Login function
  logout,         // Logout function
  switchFilial,   // Change active filial
  enterDemoMode,  // Enter demo mode
  exitDemoMode,   // Exit demo mode
} = useAuth();
```

### Protected Routes
```typescript
// In any dashboard page
import { useRequireAuth } from '@/contexts/AuthContext';

export default function MyPage() {
  const { user, isLoading } = useRequireAuth();
  
  if (isLoading) return <Loading />;
  // Page content...
}
```

---

## Enterprise Grid System

### Basic Usage
```tsx
import { EnterpriseGrid } from '@/components/ui';
import type { GridSchema } from '@/types/grid';

const schema: GridSchema = {
  id: 'my-grid',
  title: 'My Data',
  apiPath: 'module/form',
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name', sortable: true },
    { id: 'status', header: 'Status', accessorKey: 'status', filterable: true },
  ],
  filters: [
    { id: 'status', label: 'Status', type: 'select', options: [...] },
  ],
  actions: {
    add: true,
    edit: true,
    delete: true,
    view: true,
  },
};

<EnterpriseGrid schema={schema} />
```

### GridSchema Interface
```typescript
interface GridSchema {
  id: string;
  title: string;
  apiPath: string;
  columns: ColumnDef[];
  filters?: FilterDef[];
  actions?: ActionsConfig;
  defaultSort?: { id: string; desc: boolean };
  defaultPageSize?: number;
  selectable?: boolean;
  expandable?: boolean;
  apiColumns?: string[]; // Override columns sent to API
}
```

---

## Form Components

### FormLookup (Autocomplete)
```tsx
<FormLookup
  name="client_id"
  label="Client"
  endpoint="ap/clients"
  displayField="name"
  valueField="id"
  searchFields={['name', 'phone']}
  minChars={2}
/>
```

### FormDatePicker
```tsx
<FormDatePicker
  name="date"
  label="Date"
  minDate={new Date()}
  format="dd.MM.yyyy"
/>
```

---

## Customization System

### Using Customization Store
```typescript
import { useCustomizationStore } from '@/stores/customization';

const {
  colorPreset,
  setColorPreset,
  sidebarStyle,
  setSidebarStyle,
  layoutDensity,
  setLayoutDensity,
  // ... more options
} = useCustomizationStore();
```

### CSS Variables
The customization system injects CSS variables into `:root`:
```css
:root {
  --primary: #8B5CF6;
  --primary-light: #A78BFA;
  --sidebar-bg: #1E1B4B;
  --navbar-bg: rgba(255,255,255,0.8);
  --border-radius: 0.75rem;
  /* ... more variables */
}
```

---

## Login Page

### Features
1. **Animated Background** - Parallax gradient spheres, animated stars
2. **Feature Showcase** - 4 tabs (Sales, Integrations, Analytics, Management)
3. **Feature Modals** - Click any feature card for details
4. **Demo Mode** - "Try Demo" button for preview without credentials
5. **Help Center** - Quick start guide, FAQ, contact support
6. **Floating Help Button** - Always accessible help trigger

### Demo Mode
When demo mode is activated:
- Mock user and filial are loaded
- Sample menu structure is provided
- No real API calls are made for auth
- User can explore the UI freely

---

## Remaining Work

### High Priority
- [ ] **Real Data Testing** - Test all grids with actual backend data
- [ ] **Error Handling** - Implement proper error boundaries and toast notifications
- [ ] **Loading States** - Add skeleton loaders for all data-fetching components
- [ ] **Form Validation** - Add Zod schemas for all form pages
- [ ] **Print Functionality** - Implement print views for reports

### Medium Priority
- [ ] **Non-Grid Pages** - Migrate complex pages that aren't simple tables:
  - Order creation/editing with multiple sections
  - Invoice generation
  - Contract management
- [ ] **Dashboard Widgets** - Implement actual dashboard charts and KPIs
- [ ] **Notifications System** - Real-time notifications
- [ ] **User Profile Page** - Password change, settings
- [ ] **Audit Log** - Track user actions

### Low Priority
- [ ] **PWA Support** - Offline capability
- [ ] **Dark Mode** - Full dark theme support
- [ ] **Keyboard Shortcuts** - Power user features
- [ ] **Bulk Operations** - Multi-select actions in grids
- [ ] **Advanced Exports** - PDF reports, custom templates

### Technical Debt
- [ ] **Unit Tests** - Add Jest/Vitest tests for hooks and utilities
- [ ] **E2E Tests** - Playwright tests for critical flows
- [ ] **Performance Optimization** - Code splitting, lazy loading
- [ ] **Accessibility** - ARIA labels, keyboard navigation
- [ ] **SEO** - Meta tags, OpenGraph

---

## How to Add New Features

### Adding a New Grid Page

1. **Define the schema** in `src/config/formRegistry.tsx`:
```typescript
export const myNewGridConfig: GridSchema = {
  id: 'my-new-grid',
  title: 'My New Grid',
  apiPath: 'module/form_name',
  columns: [...],
  filters: [...],
  actions: { add: true, edit: true, delete: true },
};

// Add to registry
MANUAL_FORM_REGISTRY['module/form_name'] = myNewGridConfig;
```

2. **Access via URL**: `/form/module/form_name`

### Adding a New Form Page

1. **Create the page** in `src/app/(dashboard)/form/module/form_name/`:
```tsx
// [id]/page.tsx for edit
// new/page.tsx for create

import { FormPageTemplate } from '@/components/templates';

const schema = z.object({
  name: z.string().min(1),
  // ... fields
});

export default function MyFormPage() {
  return (
    <FormPageTemplate
      title="Edit Item"
      apiPath="module/form_name"
      schema={schema}
    >
      {/* Form fields */}
    </FormPageTemplate>
  );
}
```

### Adding a New Hook

1. Create in `src/hooks/`
2. Export from `src/hooks/index.ts`

### Adding a New UI Component

1. Create in `src/components/ui/`
2. Export from `src/components/ui/index.ts`

---

## Environment Variables

```env
# .env.local
NEXT_PUBLIC_API_URL=https://crm.carsale.uz
```

---

## Running the Project

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build
npm run build

# Start production
npm start

# Parse HTML forms (regenerate grid schemas)
npx tsx scripts/parse-html-forms.ts
```

---

## Contact & Support

For questions about this migration project, contact the development team.

---

*Last updated: January 2026*
