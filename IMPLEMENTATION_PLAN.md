# Implementation Plan & Requirements Specification — Shopping Cart Modernization

> **Status:** Implemented & Build Verified (`tsc --noEmit` + `vite build` lulus)  
> **Source Legacy File:** [`legacy/index.html`](./legacy/index.html)  
> **Target Stack:** React 18+, TypeScript (strict), Vite, Tailwind CSS, Lucide Icons, Zustand (`persist` middleware)

---

## 1. Ketentuan Utama (Requirements Asli)

Berikut adalah ketentuan asli proyek beserta pemetaan ke 6 requirement implementasi wajib:

1. **Create dialog window when user want to checkout or remove item from shopping cart**  
   → Mengganti `window.alert()` / `window.confirm()` dengan komponen `ConfirmDialog` custom yang aksesibel untuk aksi **Checkout** maupun **Remove Item**.
2. **Create notifications when user add item to the shopping cart**  
   → Menampilkan sistem notifikasi **Toast** non-blocking di pojok layar saat item ditambahkan (serta saat item dihapus / checkout berhasil / terjadi error).
3. **AI-assisted Frontend Architecture Modernization**  
   → Menganalisis dan memperbaiki seluruh masalah arsitektur HTML/CSS/JS legacy (`問題1`–`問題16`) menggunakan framework modern (React + TypeScript + Vite + Tailwind CSS + Zustand).
4. **Count total quantity for user's shopping cart**  
   → Menghitung total seluruh kuantitas (`sum(item.quantity)`, bukan jumlah jenis produk) secara reaktif dan menampilkannya pada badge `Header` serta judul `CartDrawer`.
5. **Add a search box for user to find products easier**  
   → Menambahkan komponen `SearchBar` (yang sebelumnya hilang dari HTML legacy) dengan `useDebounce(300ms)`, pencarian case-insensitive pada `name` & `category`, tombol clear, dan empty state.
6. **Fix quantity couldn't update by multiples**  
   → Setiap produk memiliki `step` & `minQty`. Tombol `+/-`, tombol "Add to Cart", dan input angka manual bekerja serta tervalidasi sesuai kelipatan `step` produk tersebut.

---

## 2. Bobot Evaluasi & Target Kualitas

| Area Evaluasi | Bobot | Fokus Utama |
|---|---|---|
| Arsitektur & Code Structure | **60%** | Pemisahan concern (UI, hooks, services, store, utils, types), strict TypeScript (tanpa `any`), modularitas, clean React patterns |
| Perbaikan Masalah CSS & Logic dari `index.html` | **30%** | Responsivitas, layout modern tanpa `float`/`fixed width`, error handling, cleanup event listener, debounce, tanpa inline `onclick` / global `var` |
| Fungsionalitas, UX & Polish | **10%** | Toast, dialog konfirmasi, loading/error/empty state, persistensi cart, aksesibilitas (keyboard & ARIA) |

---

## 3. Data Produk & Skema TypeScript

8 produk asli dari `index.html` dipertahankan (mata uang **`NT$`**) dengan tambahan properti `category`, `step`, `minQty`, dan `iconName` / placeholder gambar bersih agar tidak menampilkan teks `"圖片載入中..."`.

| ID | Nama Produk | Harga (`NT$`) | Category | `step` | `minQty` |
|---:|---|---:|---|---:|---:|
| 1 | `無線藍牙耳機` | 2,999 | Audio | 1 | 1 |
| 2 | `智慧手錶` | 8,999 | Wearable | 1 | 1 |
| 3 | `便攜式充電器` | 1,299 | Accessories | 2 | 2 |
| 4 | `無線滑鼠` | 899 | Peripherals | 2 | 2 |
| 5 | `機械鍵盤` | 3,999 | Peripherals | 1 | 1 |
| 6 | `網路攝影機` | 2,199 | Accessories | 1 | 1 |
| 7 | `USB隨身碟` | 599 | Storage | 5 | 5 |
| 8 | `桌面擴音器` | 1,599 | Audio | 2 | 2 |

> **Catatan Visual Gambar:** Direkomendasikan menggunakan kartu ikon vektor **Lucide Icons** yang bersih & bergradien per kategori (100% offline-safe, tajam di semua DPI, tidak pernah gagal load). Alternatifnya dapat memakai URL `placehold.co` bila diperlukan gambar raster.

### Definisi Tipe (`src/types/index.ts`)
```ts
export type ProductCategory =
  | 'Audio'
  | 'Wearable'
  | 'Accessories'
  | 'Peripherals'
  | 'Storage';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  image: string; // nama asset/key ikon atau URL placeholder
  step: number;
  minQty: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface ConfirmDialogState {
  mode: 'remove' | 'checkout';
  targetProduct?: Product;
}
```

---

## 4. Arsitektur Folder & Pembagian Tanggung Jawab

> **Rencana Lokasi File Legacy:** File `index.html` asli akan dipindahkan ke `legacy/index.html` sebagai referensi perbandingan (atau digantikan oleh `index.html` entry point Vite di root). *Perlu konfirmasi sebelum eksekusi.*

```text
├── legacy/
│   └── index.html                  # Arsip file legacy asli (referensi audit)
├── index.html                      # Entry point Vite (HTML5 minimal + mount #root)
├── package.json
├── tsconfig.json                   # strict: true, noUnusedLocals, noUnusedParameters
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx                    # Bootstrap React StrictMode
    ├── index.css                   # Tailwind directives + base utility styles
    ├── App.tsx                     # Root composition, modal/drawer coordination, Escape handler
    ├── types/
    │   └── index.ts                # Interface & type definitions terpusat
    ├── data/
    │   └── products.ts             # Dataset 8 produk asli + category, step, minQty
    ├── services/
    │   └── productService.ts       # Simulasi async fetchProducts() & submitCheckout() (dengan error handling)
    ├── store/
    │   ├── useCartStore.ts         # Zustand store + persist (items persisted, UI state ephemeral)
    │   └── useToastStore.ts        # Zustand store untuk queue notifikasi toast
    ├── hooks/
    │   ├── useDebounce.ts          # Generic hook useDebounce<T>(value, delay = 300)
    │   └── useProducts.ts          # Data fetching hook (products, isLoading, error, refetch)
    ├── utils/
    │   ├── formatCurrency.ts       # Formatter NT$ via Intl.NumberFormat('zh-TW')
    │   └── quantity.ts             # normalizeQuantityToStep(raw, step, minQty) & clamp helper
    └── components/
        ├── layout/
        │   └── Header.tsx          # Flex header, judul toko, tombol Cart + badge total quantity
        ├── product/
        │   ├── SearchBar.tsx       # Input search + icon + tombol clear + jumlah hasil
        │   ├── ProductGrid.tsx     # Grid responsif (1 / 2 / 4 kolom), loading/error/empty states
        │   ├── ProductCard.tsx     # Visual bersih, kategori badge, harga NT$, info kelipatan, tombol Add
        │   └── ProductSkeleton.tsx # Loading skeleton cards saat fetch produk
        ├── cart/
        │   ├── CartDrawer.tsx      # Slide-over drawer + backdrop + total qty + total harga + Checkout btn
        │   ├── CartItem.tsx        # Baris item: visual, harga satuan, subtotal, QuantityInput, trash btn
        │   └── QuantityInput.tsx   # Kontrol [-], input manual (onBlur/Enter validation), [+]
        └── ui/
            ├── ConfirmDialog.tsx   # Modal konfirmasi reusable (Remove Item & Checkout w/ loading state)
            ├── ToastContainer.tsx  # Stack toast animasi di pojok layar dengan auto-dismiss & tombol tutup
            └── EmptyState.tsx      # Komponen kosong reusable (empty cart / empty search / error retry)
```

---

## 5. Audit & Matriks Perbaikan Masalah Legacy (`問題1`–`問題16`)

| Kode | Masalah di `index.html` Legacy | Lokasi Legacy | Solusi di Arsitektur Baru |
|---|---|---|---|
| **問題1** | Fixed width `.container { width: 1200px }` | Baris 18 | Tailwind `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` |
| **問題2** | `float: right` pada `.cart-icon` rusak di layar kecil | Baris 36 | Flexbox layout (`flex items-center justify-between gap-4`) di `Header.tsx` |
| **問題3** | Grid statis `repeat(4, 1fr)` pecah di mobile | Baris 60 | Grid responsif `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5` |
| **問題4** | Media query mobile kurang lengkap (hanya `768px`, 2 kolom) | Baris 230 | Mobile-first breakpoints Tailwind (`default: 1 col`, `sm: 2 cols`, `lg: 4 cols`) + drawer `w-full sm:w-96` |
| **問題5** | Selektor CSS terlalu bersarang (`.container .products-grid .product-card .product-image`) & SVG rusak | Baris 243 | Utilitas Tailwind flat per komponen (0 nested selector override) + komponen visual bersih tanpa teks SVG terpotong |
| **問題6** | Polusi variabel global (`var products`, `var cart`, `var isLoading`) | Baris 277 | Modular ES modules, React state/hooks, dan Zustand store (`useCartStore`, `useToastStore`) |
| **問題7** | `loadProducts()` tanpa error handling | Baris 282 | `productService.fetchProducts()` berbasis Promise + `try/catch` di `useProducts` dengan state `isLoading`, `error`, dan tombol Retry |
| **問題8** | Manipulasi DOM manual & `innerHTML` berulang (risiko XSS) | Baris 307 | Declarative React rendering + JSX auto-escaping + `useMemo` untuk filter produk |
| **問題9** | `searchProducts()` tanpa debounce, case-sensitive, & input HTML tidak ada | Baris 326 | `SearchBar.tsx` + `useDebounce(searchTerm, 300)` + filter case-insensitive pada `name` & `category` + `EmptyState` |
| **問題10** | Tidak ada feedback saat menambah item ke keranjang | Baris 383 | `useToastStore.addToast(...)` menampilkan nama produk & jumlah (`step`) yang ditambahkan |
| **問題11** | `updateCartDisplay()` melakukan query DOM & rewrite `innerHTML` berulang | Baris 413 | Derived state reaktif dari Zustand selector + komponen `CartItem` ber-key `product.id` |
| **問題12** | `checkout()` memakai `alert()`, tanpa loading state, dialog, atau error handling | Baris 462 | `ConfirmDialog` ringkasan order + async `submitCheckout()` (~1.5–2 detik) dengan spinner & tombol disabled + `try/catch` + toast |
| **問題13** | Inline `onclick="..."` string HTML tanpa event delegation | Baris 478 | React synthetic event handlers (`onClick`, `onChange`, `onBlur`, `onKeyDown`) dengan `useCallback` |
| **問題14** | `window.addEventListener('resize', ...)` tanpa debounce & tidak diperlukan | Baris 479 | Dihapus seluruhnya; responsivitas ditangani murni oleh CSS Grid / Flexbox Tailwind |
| **問題15** | `window.addEventListener('load', ...)` tanpa error handling | Baris 485 | `useEffect` di `useProducts` (dengan guard `isCancelled` / cleanup agar aman di React StrictMode) + `try/catch` |
| **問題16** | `document.addEventListener('click', ...)` tanpa cleanup listener | Baris 490 | Backdrop click handler deklaratif + `useEffect` untuk `keydown` (`Escape`) lengkap dengan `return () => window.removeEventListener(...)` |

### Temuan Tambahan di Luar Komentar `問題` (Ikut Diperbaiki)
- **Format Mata Uang:** `NT$ 2999` → `NT$ 2,999` melalui `Intl.NumberFormat('zh-TW')`.
- **Persistensi Keranjang:** Menggunakan Zustand `persist` middleware agar isi keranjang tidak hilang saat browser di-refresh (hanya menyimpan `items` via `partialize`, bukan `isOpen`/`isCheckingOut`).
- **Aksesibilitas (a11y):** Elemen interaktif memakai `<button>` semantik, `aria-label`, `role="dialog"`, `aria-modal="true"`, fokus tombol jelas, dan manajemen tombol `Escape` berlapis (menutup `ConfirmDialog` teratas terlebih dahulu sebelum `CartDrawer`).
- **Fungsi `removeFromCart` tanpa UI:** Menambahkan tombol ikon `Trash2` pada setiap `CartItem`.
- **Bug Update Kelipatan:** `updateQuantity` sebelumnya selalu `±1` dan langsung menghapus item tanpa konfirmasi.

---

## 6. Spesifikasi Detail Per Requirement

### 6.1 State Management (`src/store/`)
- **`useCartStore.ts`** (Zustand + `persist`):
  - **State:** `items: CartItem[]`, `isOpen: boolean`, `isCheckingOut: boolean`
  - **Persist config:** `name: 'boutique-cart-storage'`, `version: 1`, `partialize: (state) => ({ items: state.items })`
  - **Actions:**
    - `addItem(product: Product): void` — menambah sebanyak `product.step` (baik item baru maupun item yang sudah ada).
    - `updateQuantity(productId: number, nextQuantity: number): void` — menormalisasi ke kelipatan `step` dan minimal `minQty`.
    - `removeItem(productId: number): void` — menghapus item dari `items`.
    - `clearCart(): void` — mengosongkan `items`.
    - `openCart()`, `closeCart()`, `toggleCart()`, `setCheckingOut(flag: boolean)`.
  - **Selectors (Derived / Reactive):**
    - `selectTotalQuantity(state)` → `items.reduce((sum, item) => sum + item.quantity, 0)`
    - `selectTotalPrice(state)` → `items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)`
- **`useToastStore.ts`** (Zustand tanpa persist):
  - **State:** `toasts: Toast[]`
  - **Actions:** `addToast(message, type, duration = 3000)`, `removeToast(id)`.
  - Auto-dismiss menggunakan `setTimeout` yang dibersihkan dengan benar saat toast ditutup manual (tidak ada timer bocor).

### 6.2 Quantity Update by Multiples (`src/utils/quantity.ts` & `QuantityInput.tsx`)
Aturan normalisasi deterministik:
1. Input kosong, `NaN`, atau `<= 0` → kembalikan `minQty` (atau revert ke quantity valid sebelumnya).
2. Jika nilai bukan kelipatan `step` → bulatkan ke kelipatan `step` terdekat:
   ```ts
   const rounded = Math.round(parsed / step) * step;
   return Math.max(minQty, rounded);
   ```
   Contoh untuk `step = 5, minQty = 5` (`USB隨身碟`):
   - `3` → `5`
   - `7` → `5`
   - `8` → `10`
   - `0` / `-5` / `"abc"` → `5`
3. **Tombol `+`**: `quantity + step`
4. **Tombol `-`**:
   - Jika `quantity > minQty`: `Math.max(minQty, quantity - step)`
   - Jika `quantity <= minQty`: **jangan langsung hapus**, panggil callback `onRequestRemove()` untuk membuka `ConfirmDialog` konfirmasi hapus item.
5. **Input manual**: gunakan draft string state lokal agar user bebas mengetik/menghapus digit. Validasi dan commit nilai hanya saat `onBlur` atau menekan `Enter` (jika `Escape` ditekan saat fokus di input, batalkan edit & kembalikan draft ke `quantity`). Jika nilai hasil pembulatan berbeda dari input user, tampilkan toast `info` singkat (opsional / UX polish).

### 6.3 Dialog Konfirmasi (`ConfirmDialog.tsx`)
- **Mode `remove`**: Menampilkan nama produk & jumlah saat ini. Klik konfirmasi → `removeItem(id)` + toast info/success penghapusan.
- **Mode `checkout`**: Menampilkan ringkasan **Total Quantity** (`totalQty` item) dan **Total Harga** (`NT$ ...`). Klik konfirmasi:
  1. Set `isCheckingOut = true`.
  2. Disable tombol Confirm, Cancel, backdrop click, dan Escape.
  3. Tampilkan spinner (`Loader2` Lucide dengan `animate-spin`) selama simulasi `submitCheckout()` (~1.5–2 detik).
  4. **Sukses:** `clearCart()`, tutup dialog, `closeCart()`, tampilkan toast `success`.
  5. **Error:** `isCheckingOut = false`, dialog tetap terbuka atau tampilkan toast `error` agar user dapat mencoba ulang.
- **Layering Keyboard `Escape`**: Handler terpadu memastikan `Escape` hanya menutup dialog teratas (`ConfirmDialog` dulu; `CartDrawer` hanya bila dialog tidak terbuka; diabaikan saat `isCheckingOut`).

### 6.4 Search Box (`SearchBar.tsx` + `useDebounce.ts`)
- State `searchQuery` diperbarui instan agar pengetikan tetap responsif.
- `debouncedQuery = useDebounce(searchQuery, 300)`.
- `filteredProducts` dihitung dengan `useMemo`:
  - Trim & lowercase `debouncedQuery`.
  - Cocokkan dengan `product.name.toLowerCase()` **atau** `product.category.toLowerCase()`.
- Tombol `X` untuk clear query dengan cepat.
- Jika `filteredProducts.length === 0`, tampilkan `EmptyState` dengan tombol reset pencarian.

### 6.5 Loading, Error, & Retry State (`useProducts.ts` & `productService.ts`)
- `fetchProducts()` mensimulasikan latensi jaringan (~800–1200ms) dengan dukungan error handling nyata (`try/catch` + kemampuan simulasikan error untuk pengujian).
- Saat loading: tampilkan 8 kartu `ProductSkeleton`.
- Saat error: tampilkan `EmptyState` varian error dengan pesan jelas dan tombol **Retry** (`refetch()`).
- Guard cleanup di `useEffect` (`let cancelled = false; ... return () => { cancelled = true; }`) agar aman terhadap double-invoke React StrictMode.

---

## 7. Tahapan Implementasi (Eksekusi Setelah Plan Disetujui)

1. **Fase 1 — Project Scaffolding & Tooling**
   - Arsipkan `index.html` asli ke `legacy/index.html` (jika disetujui).
   - Setup project Vite + React + TypeScript + Tailwind CSS + `lucide-react` + `zustand`.
   - Aktifkan strict compiler options di `tsconfig.json`.
2. **Fase 2 — Domain Model, Data, Utilities & Services**
   - Buat `src/types/index.ts`, `src/data/products.ts`, `src/utils/formatCurrency.ts`, `src/utils/quantity.ts`, `src/services/productService.ts`.
3. **Fase 3 — State Management & Custom Hooks**
   - Buat `src/store/useCartStore.ts` (dengan `persist`), `src/store/useToastStore.ts`, `src/hooks/useDebounce.ts`, `src/hooks/useProducts.ts`.
4. **Fase 4 — Komponen UI & Integrasi**
   - UI primitives: `EmptyState.tsx`, `ToastContainer.tsx`, `ConfirmDialog.tsx`.
   - Layout & Product: `Header.tsx`, `SearchBar.tsx`, `ProductSkeleton.tsx`, `ProductCard.tsx`, `ProductGrid.tsx`.
   - Cart: `QuantityInput.tsx`, `CartItem.tsx`, `CartDrawer.tsx`.
   - Root wiring di `src/App.tsx` (state dialog, layered `Escape` handler, toast triggers).
5. **Fase 5 — Verifikasi & Quality Check**
   - Type check & production build: `npx tsc --noEmit` dan `npm run build`.
   - Uji manual seluruh skenario di browser (checklist bagian 8).

---

## 8. Rencana Verifikasi (Acceptance Checklist)

- [ ] **Build & Types:** `npx tsc --noEmit` dan `npm run build` lulus tanpa error/warning; tidak ada `any`.
- [ ] **Responsivitas:** Layout rapi di `375px` (1 kolom), `768px` (2 kolom), `1280px+` (4 kolom); tidak ada horizontal overflow.
- [ ] **Search & Debounce:** Pencarian `"audio"`, `"USB"`, `"耳機"`, atau huruf besar/kecil memfilter dengan benar setelah ~300ms; query tak cocok menampilkan empty state + tombol clear.
- [ ] **Quantity Multiples:**
  - `USB隨身碟` (`step: 5`): Add to Cart → `+5`; tombol `+` → `10`; ketik `7` + `Enter` → `5`; ketik `8` + blur → `10`; ketik `0` / `-3` / `abc` → `5`.
  - `便攜式充電器` / `無線滑鼠` / `桌面擴音器` (`step: 2`): bekerja dalam kelipatan `2`.
  - Klik `-` saat qty == `minQty` membuka `ConfirmDialog` hapus item.
- [ ] **Cart Counter:** Badge `Header` dan `CartDrawer` menampilkan total `sum(item.quantity)`, bukan jumlah jenis produk.
- [ ] **Remove Item Dialog:** Klik icon trash → muncul `ConfirmDialog` → batal tidak menghapus; konfirmasi menghapus item + toast muncul.
- [ ] **Checkout Dialog:** Klik Checkout → muncul `ConfirmDialog` berisi total qty & total harga `NT$` → konfirmasi menampilkan loading spinner (~1.5–2s) & tombol disabled → setelah selesai cart kosong, drawer tertutup, toast sukses muncul.
- [ ] **Notifications:** Toast tampil setiap kali tambah item (nama + qty), hapus item, dan checkout selesai; bisa ditutup manual & auto-dismiss.
- [ ] **Persistence:** Refresh halaman → isi keranjang tetap ada, drawer tertutup.
- [ ] **Keyboard & Cleanup:** `Escape` menutup `ConfirmDialog` dulu sebelum `CartDrawer`; tidak ada `window.alert`/`window.confirm`/`var`/inline `onclick`/`window.resize`.
- [ ] **Error Handling:** Simulasi error pada `fetchProducts` memunculkan pesan error + tombol Retry yang berfungsi.

---

## 9. Keputusan Terbuka (Konfirmasi Sebelum Eksekusi)

1. **Bahasa UI:** Gunakan **Traditional Chinese (`zh-TW`)** penuh seperti `index.html` asli *(rekomendasi)*, atau label UI **Bahasa Inggris** dengan nama produk asli (`無線藍牙耳機`, dsb.)?
2. **File `index.html` Legacy:** Pindahkan ke `legacy/index.html` agar struktur root Vite bersih *(rekomendasi)*, atau simpan dengan nama `index.legacy.html`?
3. **Visual Produk:** Gunakan kartu ikon vektor **Lucide Icons** berwarna per kategori *(rekomendasi — offline-safe)*, atau URL gambar **`placehold.co`**?
