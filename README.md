# ProductHub

A product management dashboard built with Vue 3, TypeScript, Vue Router, Pinia, TanStack Query, PrimeVue 4, and Tailwind CSS v4.

## Features

- **Authentication & Role-Based Access Control (RBAC)**:
  - Pinia setup store (`useAuthStore`) managing user session, token persistence in `localStorage` (with safe JSON parsing), and login/logout actions.
  - Global `beforeEach` route guards handling `requiresAuth`, `guestOnly`, and role-based restrictions (`roles`) with typed `RouteMeta` via TypeScript module augmentation.
  - Login flow using `authService`, PrimeVue form controls, loading states, and explicit error feedback.
- **Dashboard Overview**:
  - Summary KPI cards (*Total Products*, *Inventory Value*, *Average Price*, *Highest Price*) derived with `computed`.
  - *Recent Products* list showing the latest five items with formatted IDR pricing and dates.
- **Product Management & Detail View**:
  - Create and edit products inside a modal `Dialog` using `InputNumber` (IDR currency mode) and Zod schema validation.
  - Debounced client-side search (`useDebounceFn`) persisted with `useLocalStorage`.
  - Dynamic `/products/:id` detail page with `beforeEnter` parameter validation, reactive `computed` route params, TanStack Query `enabled` guards, and Axios `404` handling (`isAxiosError`).
- **Responsive Layout & Theming**:
  - Nested `AppLayout` routing separating authenticated views from `/login`.
  - Desktop sticky sidebar and mobile `Drawer` navigation, paired with synchronized light/dark mode across PrimeVue (`Aura`) and Tailwind CSS v4 (`@custom-variant dark`).

## Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Core** | Vue 3 (`<script setup lang="ts">`), TypeScript, Vite |
| **Routing & State** | Vue Router 4, Pinia |
| **Server State & HTTP** | TanStack Query (`@tanstack/vue-query`), Axios |
| **UI & Styling** | PrimeVue 4 (`Aura`), Tailwind CSS v4, Lucide Icons (`@lucide/vue`) |
| **Validation & Utilities** | Zod, VueUse (`@vueuse/core`) |
| **Mock API** | `json-server` (`db.json`) |

## Project Structure

```text
src/
├── components/
│   ├── dashboard/          # DashboardOverview, StatsCard, RecentProducts
│   ├── layout/             # AppLayout, AppHeader, AppSidebar
│   ├── BaseInput.vue       # PrimeVue search input with debounced model binding
│   ├── baseToast.vue       # Toast notification banner
│   ├── DropDownMenu.vue    # Account menu with click-outside, Escape, and logout
│   ├── ProductCard.vue     # Product item card (Detail, Edit, Delete)
│   ├── ProductForm.vue     # Zod-validated create/edit form
│   └── ThemeToggle.vue     # Light/dark theme switcher
├── composable/             # useProductQuery (list + detail), useToast
├── router/                 # Route definitions, nested layout, beforeEnter & beforeEach guards
├── schemas/                # Zod schemas (ProductSchemaType)
├── services/               # Axios client, productService, authService
├── stores/                 # Pinia stores (useAuthStore)
├── types/                  # Domain interfaces (Product, User) & Vue Router RouteMeta types
├── utils/                  # formatPrice (IDR), formatDate (id-ID), getErrorMessage
└── views/                  # DashboardView, ProductsView, ProductsDetailView, CategoryView, LoginView
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the mock REST API (`http://localhost:3000`) in the first terminal:
   ```bash
   npm run json-server
   ```
   > `db.json` serves both `/products` and `/users` endpoints and is excluded from Vite's file watcher in `vite.config.ts` to prevent full-page reloads on write.

3. Start the Vite dev server in a second terminal:
   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Run `vue-tsc -b` type-checking and production build |
| `npm run preview` | Serve the production build locally |
| `npm run json-server` | Run `json-server` watching `db.json` on port 3000 |
| `npx vue-tsc --noEmit -p tsconfig.app.json` | Run TypeScript type-checking without emitting files |

## Implementation Notes

- **Form vs API Contracts**: Form payloads use `ProductSchemaType` (inferred from Zod without `id`), whereas API responses use `Product` (`id` and optional `createdAt`).
- **Simulated Network Latency**: `useProductQuery.ts` includes a 2-second delay on list, create, and update requests to surface loading and pending UI states during development.
- **Partial Updates**: Product edits use HTTP `PATCH` so only modified fields are transmitted.

## Next Steps

- Filter sidebar navigation items based on the authenticated user's role
- Move the API base URL into `import.meta.env.VITE_API_BASE_URL`
- Add a 404 catch-all route and category management CRUD
- Add unit and component tests with Vitest
