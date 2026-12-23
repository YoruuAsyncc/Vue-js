# ProductHub

A product and category management dashboard built with Vue 3, TypeScript, Vue Router, Pinia, TanStack Query, PrimeVue 4, and Tailwind CSS v4. This repository serves as a complete hands-on capstone covering modern Vue 3 + TypeScript fundamentals prior to transitioning to Nuxt.js.

## Features

- **Authentication & Role-Based Access Control (RBAC)**:
  - Pinia setup store (`useAuthStore`) managing user session, token persistence in `localStorage` (with safe JSON parsing), and login/logout actions.
  - Global `beforeEach` route guards handling `requiresAuth`, `guestOnly`, and role-based restrictions (`roles: ["admin", "user"]`) with typed `RouteMeta` via TypeScript module augmentation.
  - Login flow using `authService`, PrimeVue form controls, loading states, and explicit error feedback.
- **Dashboard Overview**:
  - Summary KPI cards (*Total Products*, *Inventory Value*, *Average Price*, *Highest Price*) derived with `computed`.
  - *Recent Products* list showing the latest five items with formatted IDR pricing and dates.
- **Product Management, Server-Side Querying & Detail View**:
  - Server-side pagination (`_page`, `_limit`, `x-total-count`), debounced search (`q` via `useDebounceFn` + `useLocalStorage`), category filtering (`categoryId`), and sorting (`_sort`, `_order`) combined via parameterized TanStack Query `queryKey`s and `keepPreviousData`.
  - Automatic pagination reset on filter/sort/search changes and `totalPages` overflow guard after deletions.
  - Create and edit products inside a modal `Dialog` using `InputNumber` (IDR currency mode) and Zod schema validation.
  - Dynamic `/products/:id` detail page with `beforeEnter` parameter validation, reactive `computed` route params, TanStack Query `enabled` guards, Axios `404` handling (`isAxiosError`), category lookup, formatted IDR pricing, description fallback, and creation date.
- **Category Management (`/category`)**:
  - Summary KPI cards (*Total Category*, *Total Products*), trimmed search filtering, and a PrimeVue `DataTable` with computed per-category `Product Count`.
  - Single reusable Create/Edit `Dialog` with Zod validation (`categorySchema`) and `PATCH` updates.
  - Delete confirmation using PrimeVue `ConfirmDialog` (`ConfirmationService` + `useConfirm`) paired with a referential-integrity guard that prevents deleting categories still referenced by products.
  - Cross-query cache invalidation refreshing both `["categories"]` and `["products"]` on mutations, plus role-based UI (`user` read-only access, `admin` full CRUD).
- **Responsive Layout & Theming**:
  - Nested `AppLayout` routing separating authenticated views from `/login`, with `min-w-0` flex containment to prevent horizontal overflow on mobile.
  - Desktop sticky sidebar and mobile `Drawer` navigation, compact mobile header/account menu, responsive filter controls and product cards, and synchronized light/dark mode across PrimeVue (`Aura`) and Tailwind CSS v4 (`@custom-variant dark`).

## Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Core** | Vue 3 (`<script setup lang="ts">`), TypeScript, Vite |
| **Routing & State** | Vue Router, Pinia |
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
│   ├── BaseInput.vue       # PrimeVue search input
│   ├── BaseToast.vue       # Toast notification banner
│   ├── DropDownMenu.vue    # Account menu with click-outside, Escape, and logout
│   ├── ProductCard.vue     # Responsive product card (Detail, Edit, Delete)
│   ├── ProductForm.vue     # Zod-validated product create/edit form
│   └── ThemeToggle.vue     # Light/dark theme switcher
├── composable/             # useProductQuery, useCategoryQuery, useToast
├── router/                 # Route definitions, nested layout, beforeEnter & beforeEach guards
├── schemas/                # Zod schemas (product.schema.ts, category.schema.ts)
├── services/               # Axios client, productService, categoryService, authService
├── stores/                 # Pinia stores (useAuthStore)
├── types/                  # Domain interfaces (Product, Category, User) & RouteMeta types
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
   > `db.json` serves `/products`, `/categories`, and `/users` endpoints and is excluded from Vite's file watcher in `vite.config.ts` to prevent full-page reloads on write.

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

- **Form vs API Contracts**: Form payloads use inferred Zod types (`ProductSchemaType`, `CategorySchemaType`), whereas API responses use `Product` and `Category` (`id` and optional `createdAt`).
- **Simulated Network Latency**: `useProductQuery.ts` includes a 2-second delay on list, create, and update requests to surface loading and pending UI states during development.
- **Partial Updates**: Product and category edits use HTTP `PATCH` so only modified fields are transmitted.

## Future Enhancements

- Add category selection and description fields directly inside `ProductForm.vue`
- Apply role-based UI controls (`admin` vs `user`) to product CRUD actions
- Move the API base URL into `import.meta.env.VITE_API_BASE_URL`
- Add a 404 catch-all route and unit/component tests with Vitest
