# vue-ts-belajarcoii

Repo ini tempat saya belajar Vue 3 dan TypeScript. Isinya bukan aplikasi jadi, tapi satu halaman berisi banyak latihan yang sengaja ditumpuk: counter, slot, provide/inject, input pencarian, dropdown, toggle tema, sampai CRUD product yang datanya diambil dari API lokal.

Tujuan akhirnya pindah ke Nuxt. Sebelum ke sana saya ingin dulu terbiasa dengan reactivity, composable, dan data fetching di Vue biasa.

## Kenapa satu halaman penuh demo

Setiap kali mempelajari konsep baru, saya menambahkannya apa adanya ke `App.vue` lalu membiarkannya di sana. Halamannya jadi berantakan, tapi saya masih bisa membuka satu file dan melihat semua konsep yang pernah dipelajari tanpa berpindah page. Rencananya demo-demo ini dipindah kalau jumlahnya sudah terlalu banyak, bukan sekarang.

Studi kasus yang paling sering saya buka adalah CRUD product, karena dari situ saya belajar banyak hal sekaligus: form, validasi, loading state, dan cache.

## Yang dipakai

- Vue 3 dengan `<script setup>` dan TypeScript
- Vite
- Tailwind CSS v4 (konfigurasi lewat CSS, tidak ada `tailwind.config.js`)
- PrimeVue 4 dengan tema Aura. Baru satu komponen yang dipakai, `InputText` di `BaseInput.vue`
- TanStack Query for Vue untuk ambil data dan mutasi
- VueUse untuk `useLocalStorage`, `useDebounceFn`, `useWindowSize`, `onClickOutside`, `useDark`
- Zod untuk validasi form, tipe form diturunkan dari schema
- Axios
- json-server sebagai backend palsu

## Cara menjalankan

Ada dua proses yang harus jalan bersamaan, jadi pakai dua terminal.

Terminal pertama, backend palsunya:

```bash
npm install
npm run json-server
```

Perintah itu membaca `db.json` di root dan menyajikan data di `http://localhost:3000/products`. Alamat ini ditulis langsung di `src/services/api.ts`. Kalau json-server belum jalan, daftar produk tidak akan muncul.

Terminal kedua, aplikasinya:

```bash
npm run dev
```

Lalu buka alamat yang dicetak Vite, biasanya `http://localhost:5173`.

`db.json` sengaja dikecualikan dari watcher Vite, karena json-server menulis ke file itu setiap ada perubahan data dan tanpa pengecualian Vite akan reload terus.

Perintah lainnya:

| Perintah | Untuk apa |
| --- | --- |
| `npm run build` | Cek tipe lalu build |
| `npm run preview` | Melihat hasil build |
| `npm run json-server` | Menyalakan backend dari `db.json` |

Belum ada test, lint, formatter, maupun CI. Untuk cek tipe saja:

```bash
npx vue-tsc --noEmit -p tsconfig.app.json
```

## Isi folder

| Folder | Isinya |
| --- | --- |
| `src/App.vue` | Semua demo dan studi kasus CRUD |
| `src/components/` | Komponen latihan, termasuk `ProductCard`, `ProductForm`, `BaseCard`, `BaseInput`, `baseToast`, `DropDownMenu`, `ThemeToggle` |
| `src/composable/` | `useProductQuery` dan `useToast` yang dipakai, plus versi latihan lama |
| `src/services/` | Konfigurasi axios dan pemanggilan API product |
| `src/schemas/` | Schema Zod untuk form product |
| `src/types/` | Tipe `Product` |
| `src/keys/` | Injection key untuk provide/inject |
| `src/utils/` | Helper kecil |
| `src/style.css` | Tailwind, dark mode, dan style global lain |
| `docs/` | Catatan belajar per topik |
| `db.json` | Data palsu untuk json-server |

## Alur data product

```
App.vue
  useProductsQuery()   -> ambil data, loading, mutasi, invalidasi cache
    productService.ts  -> getAll, create, update, delete
      api.ts           -> axios ke http://localhost:3000
        json-server    -> db.json
```

Beberapa hal yang perlu diingat saat membaca kode ini:

Di `useProductQuery.ts` ada jeda dua detik sebelum setiap request. Itu ditambahkan sengaja supaya state loading sempat terlihat. Bukan bug.

Update memakai `PATCH`, jadi hanya field yang dikirim yang berubah.

Tipe form dan tipe data API berbeda: form memakai `ProductSchemaType` tanpa `id`, sedangkan data dari server memakai `Product` yang punya `id`.

## Catatan belajar

Semua tulisan ada di `docs/`:

- `reff.md`, `reactive.md`, `computed.md`, `watch.md`
- `v-if.md`, `v-show.md`, `v-for.md`
- `provide-inject.md`
- `fetch-api.md`, `search.md`, `preview-search.md`
- `showDetails-product.md`
- `ecosystem-nuxt-roadmap.md`

## Yang belum dikerjakan

Ini daftar hal yang saya tahu masih kurang, bukan janji:

- Belum ada router, jadi semuanya masih satu halaman
- Belum ada Pinia
- Toast, dropdown akun, dan sebagian form masih dibuat manual, belum memakai komponen PrimeVue
- Dark mode baru diterapkan di beberapa komponen saja
- Alamat API masih ditulis langsung di `api.ts`, belum lewat `.env`
- Versi lama `useProductsApi`, `useProduct`, dan `useLocalStorage` masih disimpan sebagai bahan membandingkan, dan `src/composable/useDark.ts` masih kosong

## Cara saya memakai repo ini

Saya menulis kodenya sendiri, bukan menyalin hasil AI. Kalau ada yang tidak paham, saya minta penjelasan dan contoh kode yang ditulis di chat, lalu saya ketik sendiri sambil menyesuaikan dengan kode yang sudah ada. Repo ini juga punya `GEMINI.md` yang mengatur hal serupa untuk asisten AI: tidak mengubah file dan tidak menjalankan perintah kecuali saya minta.