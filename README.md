# 精品商店 / Toko Butik — Modern Shopping Cart

Refactoring dan migrasi aplikasi Shopping Cart dari file legacy HTML/CSS/JS biasa ([`legacy/index.html`](./legacy/index.html)) menjadi aplikasi web modern menggunakan **React 18, TypeScript (strict), Vite 5, Tailwind CSS 3, Lucide Icons, dan Zustand (`persist` middleware)**.

Proyek ini memperbaiki seluruh 16 masalah bawaan (`問題1`–`問題16`) dari kode legacy, memenuhi seluruh requirement utama, serta menambahkan fitur alih bahasa **Traditional Chinese (`中文`) ↔ Bahasa Indonesia (`ID`)** secara real-time.

---

## ✨ Fitur Utama

- **Dialog Konfirmasi Custom (Tanpa `alert()` / `confirm()`)**
  - **Hapus Item:** Klik ikon tempat sampah pada item di keranjang untuk membuka dialog konfirmasi penghapusan.
  - **Checkout:** Menampilkan ringkasan total kuantitas dan total harga (`NT$`), lalu menjalankan simulasi API checkout (~1.6 detik) lengkap dengan loading spinner dan tombol disabled sebelum mengosongkan keranjang dan menutup drawer.
  - Mendukung penutupan berlapis dengan tombol **`Escape`** (menutup dialog teratas dulu sebelum menutup drawer).
- **Notifikasi Toast Non-Blocking**
  - Menampilkan notifikasi setiap kali produk ditambahkan ke keranjang (lengkap dengan nama produk dan jumlah), item dihapus, kuantitas dibulatkan ke kelipatan `step`, checkout berhasil/gagal, maupun peringatan keranjang kosong.
  - Auto-dismiss dengan pembersihan timer otomatis dan tombol tutup manual.
- **Total Quantity Counter Reaktif**
  - Menghitung total seluruh kuantitas (`sum(item.quantity)`), bukan sekadar jumlah jenis produk, dan menampilkannya pada badge `Header`, header `CartDrawer`, footer ringkasan, dan dialog checkout.
- **Search Bar dengan Debounce (`300ms`)**
  - Pencarian *case-insensitive* menggunakan hook `useDebounce` untuk menghindari filter berlebih di setiap ketikan.
  - Bekerja **lintas bahasa**: cocok dengan nama produk Bahasa Mandarin, nama Bahasa Indonesia, maupun kategori (contoh: `耳機`, `earphone`, `Audio`, `USB`).
  - Menyertakan tombol reset pencarian dan *empty state* ketika tidak ada produk yang cocok.
- **Update Kuantitas Berdasarkan Kelipatan (`step` / `minQty`)**
  - Tombol **Tambah ke Keranjang**, **`+`**, dan **`-`** menambah/mengurangi sebesar nilai `step` masing-masing produk.
  - Menekan **`-`** saat kuantitas berada di nilai `minQty` membuka dialog konfirmasi hapus (bukan menghapus diam-diam).
  - Input angka manual memvalidasi dan membulatkan nilai ke kelipatan `step` terdekat saat `onBlur` atau menekan `Enter` (menolak nilai kosong, `NaN`, nol, atau negatif).
- **Switch Bahasa `中文 ↔ Bahasa Indonesia`**
  - Tombol toggle bahasa (`中文 | ID`) di pojok kanan atas `Header`.
  - Menerjemahkan seluruh teks UI, nama 8 produk (termasuk item yang sudah berada di dalam keranjang), dialog, toast, pesan error, ARIA label, `<html lang>`, dan judul tab browser — sambil tetap mempertahankan mata uang **`NT$`**.
- **Persistensi `localStorage` & Aksesibilitas**
  - Isi keranjang (`boutique-cart-storage`) dan pilihan bahasa (`boutique-language-storage`) tetap tersimpan setelah browser di-refresh.
  - State UI sementara (drawer terbuka / loading checkout) sengaja tidak di-persist agar tampilan selalu bersih saat reload.
  - Elemen interaktif semantik (`<button>`, `role="dialog"`, `aria-modal`, `aria-label`, `aria-live`) dan kartu ikon vektor offline-safe.

---

## 🛠️ Tech Stack

| Teknologi | Versi / Peran |
|---|---|
| [React](https://react.dev/) | `^18.3.1` — UI library (Hooks & declarative rendering) |
| [TypeScript](https://www.typescriptlang.org/) | `^5.6.3` — Strict type safety (`strict`, `noUncheckedIndexedAccess`) |
| [Vite](https://vite.dev/) | `^5.4.11` — Dev server & production bundler |
| [Tailwind CSS](https://tailwindcss.com/) | `^3.4.17` — Utility-first responsive styling |
| [Zustand](https://zustand-demo.pmnd.rs/) | `^5.0.2` — State management + `persist` middleware |
| [Lucide React](https://lucide.dev/) | `^0.460.0` — Ikon vektor produk & antarmuka |

---

## 📦 Katalog Produk (Data Asli + Terjemahan & Kelipatan)

| ID | Nama Asli (`zh-TW`) | Terjemahan (`ID`) | Harga | Kategori | Kelipatan (`step` / `minQty`) |
|---:|---|---|---:|---|---:|
| 1 | 無線藍牙耳機 | Earphone Bluetooth Nirkabel | `NT$ 2,999` | `Audio` | `1` |
| 2 | 智慧手錶 | Jam Tangan Pintar | `NT$ 8,999` | `Wearable` | `1` |
| 3 | 便攜式充電器 | Pengisi Daya Portabel | `NT$ 1,299` | `Accessories` | `2` |
| 4 | 無線滑鼠 | Mouse Nirkabel | `NT$ 899` | `Peripherals` | `2` |
| 5 | 機械鍵盤 | Keyboard Mekanikal | `NT$ 3,999` | `Peripherals` | `1` |
| 6 | 網路攝影機 | Kamera Web | `NT$ 2,199` | `Accessories` | `1` |
| 7 | USB隨身碟 | Flashdisk USB | `NT$ 599` | `Storage` | `5` |
| 8 | 桌面擴音器 | Speaker Desktop | `NT$ 1,599` | `Audio` | `2` |

---

## 🗂️ Struktur Proyek

```text
├── legacy/
│   └── index.html                       # File HTML/CSS/JS legacy asli (arsip referensi)
├── src/
│   ├── components/
│   │   ├── cart/
│   │   │   ├── CartDrawer.tsx           # Slide-over drawer keranjang + ringkasan & tombol Checkout
│   │   │   ├── CartItem.tsx             # Item keranjang + subtotal + tombol hapus
│   │   │   └── QuantityInput.tsx        # Kontrol [-], input manual tervalidasi, [+] sesuai step
│   │   ├── layout/
│   │   │   ├── Header.tsx               # Header Flexbox sticky + badge total kuantitas
│   │   │   └── LanguageSwitcher.tsx     # Toggle bahasa 中文 | ID
│   │   ├── product/
│   │   │   ├── ProductCard.tsx          # Kartu produk, badge kategori, info kelipatan, tombol tambah
│   │   │   ├── ProductGrid.tsx          # Grid responsif (1 / 2 / 4 kolom) + loading/error/empty state
│   │   │   ├── ProductSkeleton.tsx      # Loading skeleton saat memuat data produk
│   │   │   ├── ProductVisual.tsx        # Visual ikon Lucide berwarna per kategori
│   │   │   └── SearchBar.tsx            # Input pencarian + tombol clear + jumlah hasil
│   │   └── ui/
│   │       ├── ConfirmDialog.tsx        # Modal konfirmasi reusable (Remove Item & Checkout)
│   │       ├── EmptyState.tsx           # Komponen tampilan kosong / error retry reusable
│   │       └── ToastContainer.tsx       # Daftar notifikasi toast di pojok kanan bawah
│   ├── data/
│   │   └── products.ts                  # Dataset 8 produk asli + category, step, minQty
│   ├── hooks/
│   │   ├── useDebounce.ts               # Generic hook debounce (default 300ms)
│   │   ├── useProducts.ts               # Fetch produk dengan loading/error state & cleanup
│   │   └── useTranslation.ts            # Hook akses terjemahan & nama produk sesuai locale
│   ├── i18n/
│   │   └── translations.ts              # Kamus lengkap zh-TW & Bahasa Indonesia
│   ├── services/
│   │   └── productService.ts            # Simulasi API fetchProducts & submitCheckout + ServiceError
│   ├── store/
│   │   ├── useCartStore.ts              # Zustand store keranjang + persist (items saja)
│   │   ├── useLanguageStore.ts          # Zustand store bahasa aktif + persist
│   │   └── useToastStore.ts             # Zustand store antrean toast + timer cleanup
│   ├── types/
│   │   └── index.ts                     # Definisi interface & type TypeScript terpusat
│   ├── utils/
│   │   ├── formatCurrency.ts            # Formatter mata uang NT$ (Intl.NumberFormat)
│   │   └── quantity.ts                  # Normalisasi & pembulatan kuantitas ke kelipatan step
│   ├── App.tsx                          # Orkestrasi utama, filter search, Escape handler, dialog
│   ├── index.css                        # Tailwind directives & base styling
│   └── main.tsx                         # Entry point React StrictMode
├── IMPLEMENTATION_PLAN.md               # Rencana arsitektur & spesifikasi migrasi
├── REQUIREMENTS_CHECKLIST.md            # Audit lengkap ketentuan & perbaikan 問題1–問題16
├── index.html                           # Entry point Vite
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Cara Menjalankan secara Lokal

### Prasyarat
- **Node.js** `>= 18`
- **npm** `>= 9`

### Instalasi & Menjalankan Dev Server
```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server (default: http://localhost:5173)
npm run dev
```

### Script Tersedia
| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server development Vite dengan Hot Module Replacement |
| `npm run typecheck` | Menjalankan pengecekan TypeScript strict (`tsc --noEmit`) |
| `npm run build` | Typecheck + membangun bundle produksi ke folder `dist/` |
| `npm run preview` | Menjalankan preview lokal dari hasil build `dist/` |

---

## 🔧 Ringkasan Perbaikan Masalah Legacy (`問題1`–`問題16`)

| Area | Kondisi Legacy (`legacy/index.html`) | Solusi Baru |
|---|---|---|
| Layout & Responsivitas (`問題1`–`問題4`) | Fixed `width: 1200px`, `float: right`, grid 4 kolom statis, media query minim | `max-w-7xl mx-auto`, Flexbox `Header`, grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, drawer responsif |
| CSS & Visual (`問題5`) | Selektor CSS bersarang dalam & SVG placeholder rusak | Utilitas Tailwind datar + komponen ikon `ProductVisual` |
| State & Modularitas (`問題6`) | Global `var products`, `var cart`, `var isLoading` | Modul ES, React Hooks, Zustand stores (`persist`) |
| Error Handling & Loading (`問題7`, `問題12`, `問題15`) | Tanpa `try/catch`, tanpa spinner/error state, pakai `alert()` | `ServiceError`, `ProductSkeleton`, `EmptyState` dengan retry, loading spinner checkout |
| DOM & XSS (`問題8`, `問題11`, `問題13`) | `innerHTML` string concatenation & inline `onclick` | Declarative React JSX, `useCallback`, keyed list |
| Search & Feedback (`問題9`, `問題10`) | Search tanpa debounce & input hilang; tidak ada notifikasi | `SearchBar` + `useDebounce(300ms)` + `ToastContainer` |
| Event Listener (`問題14`, `問題16`) | `window.resize` tanpa debounce & listener tanpa cleanup | Listener `resize` dihapus; `keydown` `Escape` & timer toast dibersihkan di cleanup function |

---

## 🧪 Panduan Uji Manual Cepat

1. **Bahasa (`中文 ↔ ID`):** Klik tombol **`ID`** di `Header`, lalu refresh browser untuk memastikan preferensi bahasa tetap tersimpan.
2. **Search & Debounce:** Ketik `audio`, `USB`, `耳機`, atau `keyboard` di kolom pencarian. Coba ketik `xyz123` untuk melihat empty state dan tombol reset.
3. **Kelipatan Kuantitas:** Tambahkan **Flashdisk USB (`step: 5`)** → jumlah awal `5` → klik `+` (`10`) → ketik `7` lalu `Enter` (otomatis menjadi `5`) → ketik `8` lalu klik luar (otomatis menjadi `10`) → klik `-` saat jumlah `5` (muncul dialog konfirmasi hapus).
4. **Total Quantity Counter:** Tambahkan `Flashdisk USB` (`5`) dan `Mouse Nirkabel` (`2`) → badge `Header` & `CartDrawer` menampilkan **`7`**.
5. **Remove & Checkout Dialog:** Uji tombol **Batal** dan **Konfirmasi** pada dialog hapus serta dialog checkout (perhatikan spinner ~1.6 detik lalu keranjang kosong dan toast sukses muncul).
6. **Persistensi Keranjang:** Tambahkan produk lalu refresh halaman (`F5`) — isi keranjang tetap ada sementara drawer tetap tertutup.

---

## 📄 Dokumentasi Terkait

- [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) — Rencana arsitektur, skema data, dan tahapan migrasi.
- [`REQUIREMENTS_CHECKLIST.md`](./REQUIREMENTS_CHECKLIST.md) — Audit detail pemenuhan seluruh ketentuan proyek dan `問題1`–`問題16`.
- [`legacy/index.html`](./legacy/index.html) — Kode sumber legacy asli sebelum refaktor.

> *Catatan untuk GitHub:* Jika ingin menambahkan preview visual, simpan tangkapan layar aplikasi di folder `docs/` lalu sematkan dengan `![Preview](docs/preview.png)`.
