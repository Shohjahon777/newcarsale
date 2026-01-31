# DealerApps Next.js

Modern automotive dealer management system built with Next.js, migrating from the legacy AngularJS/Biruni application.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand + React Query
- **Forms:** React Hook Form + Zod
- **UI Components:** shadcn/ui
- **Backend:** Existing Java/Jersey/Oracle (unchanged)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- Access to the backend API (Tomcat server)

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local

# Edit .env.local with your backend URL
# BACKEND_URL=https://crm.carsale.uz
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm run start
```

## Project Structure

```
dealerapps-next/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── (auth)/               # Authentication pages
│   │   │   └── login/            # Login page
│   │   └── (dashboard)/          # Main app pages
│   │       ├── layout.tsx        # Dashboard layout (sidebar + header)
│   │       ├── dashboard/        # Home dashboard
│   │       └── colors/           # Colors module (example)
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── layout/               # Layout components (Sidebar, Header)
│   │   └── providers.tsx         # App providers (React Query, Auth)
│   ├── contexts/
│   │   └── AuthContext.tsx       # Authentication context
│   ├── hooks/
│   │   ├── useQueryBuilder.ts    # Query builder hook (replaces bQuery)
│   │   └── useMutation.ts        # Save/delete mutation hooks
│   ├── lib/
│   │   ├── api/                  # API client and auth utilities
│   │   ├── i18n/                 # i18n configuration
│   │   ├── utils.ts              # Utility functions
│   │   └── validations/          # Zod schemas
│   ├── stores/
│   │   └── appStore.ts           # Zustand store
│   └── types/
│       └── index.ts              # TypeScript types
├── public/
│   └── locales/                  # Translation files
│       ├── en/                   # English
│       ├── ru/                   # Russian
│       └── uz/                   # Uzbek
└── next.config.ts                # Next.js config with API proxy
```

## API Integration

The app proxies API requests to the existing backend:

- `/b/*` → Backend business endpoints
- `/util/*` → Utility endpoints (session info, etc.)

### API Client Usage

```typescript
import { apiPost, apiQuery } from '@/lib/api/client';

// Query data
const response = await apiQuery('ap/order$list', {
  column: ['id', 'code', 'customer_name'],
  filter: [['status', '=', 'A']],
  sort: ['-created_at'],
  offset: 0,
  limit: 20,
});

// Save data
await apiPost('ap/order$save', { id: 123, name: 'Updated' });
```

### useQueryBuilder Hook

```typescript
import { useQueryBuilder } from '@/hooks/useQueryBuilder';

function OrdersPage() {
  const query = useQueryBuilder('ap/order$list', {
    columns: ['id', 'code', 'customer_name', 'amount'],
    searchFields: ['code', 'customer_name'],
    defaultSort: ['-created_at'],
  });

  return (
    <div>
      <input
        value={query.search}
        onChange={(e) => query.setSearch(e.target.value)}
        placeholder="Search..."
      />
      
      {query.data.map(order => (
        <div key={order.id}>{order.code}</div>
      ))}
      
      <button onClick={query.prevPage} disabled={!query.hasPrevPage}>
        Previous
      </button>
      <button onClick={query.nextPage} disabled={!query.hasNextPage}>
        Next
      </button>
    </div>
  );
}
```

## Migration Guide

### Mapping from Old App

| Old (Biruni/AngularJS) | New (Next.js/React) |
|------------------------|---------------------|
| `page.post()` | `apiPost()` |
| `bQuery` | `useQueryBuilder()` |
| `bGrid` | `DataGrid` component |
| `b-input` | `Input` + `useForm` |
| `page.lang` | Translation JSON files |
| `fi.add/edit/save` | `useSave()` hook |
| `fi.delete` | `useDelete()` hook |
| `page.alert` | Toast notifications |

### File Mapping

```
page/form/ap/color_list.html  → app/(dashboard)/colors/page.tsx
page/form/ap/color.html       → app/(dashboard)/colors/ColorModal.tsx
page/lang/en/ap/color_list.json → public/locales/en/colors.json
```

## Features Implemented

- [x] Authentication (login/logout/session monitoring)
- [x] Dashboard layout with sidebar navigation
- [x] API client with error handling
- [x] Query builder hook with pagination, filtering, sorting
- [x] i18n support (English, Russian, Uzbek)
- [x] Colors module (full CRUD example)

## Next Steps

1. Add more UI components (Dialog, Select, DatePicker)
2. Implement more modules (Orders, Clients, Stock)
3. Add AG Grid integration
4. Add toast notifications
5. Add comprehensive error handling

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BACKEND_URL` | Tomcat backend URL | `https://crm.carsale.uz` |
| `NEXT_PUBLIC_APP_NAME` | Application name | `DealerApps` |

## License

Private - Internal use only
# newcarsale
