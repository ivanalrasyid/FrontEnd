# Daftar Audit Ketentuan (Requirements Checklist) — Shopping Cart Modernization

> **Tanggal Audit:** 24 Desember 2026  
> **Source Legacy:** [`legacy/index.html`](./legacy/index.html)  
> **Aplikasi Aktif:** React + TypeScript (strict) + Vite + Tailwind CSS + Lucide Icons + Zustand (`persist`)  
> **Catatan Status:** Semua kolom **Status Kode** diverifikasi langsung dari source code, TypeScript strict check (`tsc --noEmit`), Vite production build, dan audit statis. Uji interaksi manual di browser tercantum di kolom cara verifikasi.

---

## A. Ringkasan Eksekutif

| Kategori | Jumlah Item | Terpenuhi di Kode | Keterangan |
|---|---:|---:|---|
| Ketentuan Utama (5 poin + AI Modernization = 6 wajib) | 6 | **6 / 6 (100%)** | Seluruhnya terimplementasi |
| Data 8 Produk Asli (`NT$`, `category`, `step`/`minQty`) | 8 | **8 / 8 (100%)** | + terjemahan Bahasa Indonesia |
| Perbaikan Masalah Legacy (`問題1`–`問題16`) | 16 | **16 / 16 (100%)** | Tidak ada `var`, `alert`, `confirm`, `innerHTML`, `resize`, inline `onclick` |
| Fitur Tambahan: Translate `中文 ↔ ID` | 1 | **1 / 1 (100%)** | Persisted di `localStorage`, switch real-time |

---

## B. Audit 6 Ketentuan Utama (Termasuk 5 Poin Asli + AI Modernization)

| # | Ketentuan Asli | Status Kode | Implementasi di Website | File Referensi | Cara Verifikasi di `localhost:5173` |
|---:|---|:---:|---|---|---|
| 1 | **Create dialog window when user want to checkout or remove item from shopping cart** *(tanpa `alert()` / `confirm()`)* | ✅ Terpenuhi | • **Remove Item:** Tombol ikon sampah (`Trash2`) di setiap `CartItem` membuka `ConfirmDialog` (`variant="danger"`). Item baru terhapus setelah konfirmasi.<br>• **Checkout:** Tombol Checkout membuka `ConfirmDialog` berisi ringkasan total quantity & total harga `NT$`. Setelah konfirmasi, tampil loading spinner (`Loader2`) ~1.6 detik, tombol disabled, lalu cart dikosongkan, drawer ditutup, dan toast sukses muncul.<br>• `Escape` menutup dialog teratas terlebih dahulu sebelum drawer (dinonaktifkan saat `isCheckingOut`). | `src/components/ui/ConfirmDialog.tsx`<br>`src/components/cart/CartItem.tsx`<br>`src/components/cart/CartDrawer.tsx`<br>`src/App.tsx` | Tambah item → buka Keranjang → klik ikon sampah → klik **Batal** (item tetap ada), ulangi & klik **Ya, Hapus** (item terhapus). Lalu klik **Checkout** → konfirmasi → perhatikan spinner ~1.6s → cart kosong & drawer tertutup. |
| 2 | **Create notifications when user add item to the shopping cart** | ✅ Terpenuhi | • Setiap tambah item ke keranjang memunculkan toast `success` di pojok kanan bawah berisi **nama produk & jumlah (`step`)**.<br>• Juga menampilkan toast untuk hapus item (`info`), penyesuaian pembulatan kelipatan (`info`), peringatan keranjang kosong (`warning`), checkout sukses (`success` + ID pesanan), dan error (`error`).<br>• Auto-dismiss + tombol tutup manual (`X`) dengan cleanup timer. | `src/store/useToastStore.ts`<br>`src/components/ui/ToastContainer.tsx`<br>`src/App.tsx` | Klik **Tambah ke Keranjang** pada produk mana pun → toast muncul di kanan bawah menampilkan nama & jumlah. Coba juga tutup manual dengan ikon `X`. |
| 2b | **AI-assisted Modernization: Framework & State Management** *(React + TS + Vite + Tailwind + Zustand persist)* | ✅ Terpenuhi | • Seluruh `var products`, `var cart`, `var isLoading` dihapus.<br>• Dimigrasikan ke React 18 Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`) dan Zustand stores (`useCartStore`, `useToastStore`, `useLanguageStore`).<br>• `useCartStore` memakai middleware `persist` (`partialize` hanya menyimpan `items`). | `src/store/useCartStore.ts`<br>`src/store/useToastStore.ts`<br>`src/store/useLanguageStore.ts`<br>`src/hooks/` | Tambah beberapa produk → refresh browser (`F5`) → isi keranjang tetap tersimpan, drawer tetap tertutup. |
| 3 | **Count total quantity for user's shopping cart** | ✅ Terpenuhi | • Selector `selectTotalQuantity` menghitung `sum(item.quantity)` secara reaktif (bukan jumlah jenis produk).<br>• Ditampilkan di badge ikon keranjang pada `Header`, badge header `CartDrawer`, baris ringkasan footer `CartDrawer`, dan di dialog konfirmasi Checkout. | `src/store/useCartStore.ts`<br>`src/components/layout/Header.tsx`<br>`src/components/cart/CartDrawer.tsx` | Tambah `USB隨身碟 / Flashdisk USB` (`step: 5`) 1× dan `無線滑鼠 / Mouse Nirkabel` (`step: 2`) 1× → badge Header & Drawer menunjukkan **`7`** (bukan `2`). |
| 4 | **Add a search box for user to find products easier** | ✅ Terpenuhi | • Komponen `SearchBar` ditambahkan dengan `useDebounce(300ms)` agar tidak memfilter di setiap ketikan.<br>• Case-insensitive & mendukung filter berdasarkan **nama produk (Mandarin & Indonesia)** maupun **kategori**.<br>• Menampilkan indikator jumlah hasil, tombol clear (`X`), dan `EmptyState` saat tidak ada hasil. | `src/components/product/SearchBar.tsx`<br>`src/hooks/useDebounce.ts`<br>`src/components/product/ProductGrid.tsx`<br>`src/App.tsx` | Ketik `audio`, `USB`, `耳機`, atau `keyboard` (huruf besar/kecil bebas). Ketik `xyz123` → muncul empty state + tombol **Hapus Pencarian**. |
| 5 | **Fix quantity couldn't update by multiples** | ✅ Terpenuhi | • Tombol **Add to Cart** menambah sebanyak `product.step`.<br>• Tombol `+` dan `-` pada `QuantityInput` menambah/mengurangi sebesar `product.step`.<br>• Menekan `-` saat quantity == `minQty` membuka `ConfirmDialog` untuk konfirmasi hapus.<br>• Input manual divalidasi & dibulatkan ke kelipatan `step` terdekat saat `onBlur` atau tekan `Enter` (minimal `minQty`, menolak `NaN`/negatif/kosong). | `src/utils/quantity.ts`<br>`src/components/cart/QuantityInput.tsx`<br>`src/components/product/ProductCard.tsx`<br>`src/store/useCartStore.ts` | Pada **Flashdisk USB (`step: 5`)**: tambah → qty `5`; klik `+` → `10`; ketik `7` + `Enter` → `5`; ketik `8` + klik luar → `10`; ketik `0` / `-3` → `5`; klik `-` saat qty `5` → muncul dialog konfirmasi hapus. |

---

## C. Audit 8 Data Produk Asli + Terjemahan

| ID | Nama Asli (`zh-TW`) | Terjemahan (`ID`) | Harga | Category | `step` / `minQty` | Status |
|---:|---|---|---:|---|---:|:---:|
| 1 | `無線藍牙耳機` | Earphone Bluetooth Nirkabel | `NT$ 2,999` | `Audio` | 1 / 1 | ✅ |
| 2 | `智慧手錶` | Jam Tangan Pintar | `NT$ 8,999` | `Wearable` | 1 / 1 | ✅ |
| 3 | `便攜式充電器` | Pengisi Daya Portabel | `NT$ 1,299` | `Accessories` | 2 / 2 | ✅ |
| 4 | `無線滑鼠` | Mouse Nirkabel | `NT$ 899` | `Peripherals` | 2 / 2 | ✅ |
| 5 | `機械鍵盤` | Keyboard Mekanikal | `NT$ 3,999` | `Peripherals` | 1 / 1 | ✅ |
| 6 | `網路攝影機` | Kamera Web | `NT$ 2,199` | `Accessories` | 1 / 1 | ✅ |
| 7 | `USB隨身碟` | Flashdisk USB | `NT$ 599` | `Storage` | 5 / 5 | ✅ |
| 8 | `桌面擴音器` | Speaker Desktop | `NT$ 1,599` | `Audio` | 2 / 2 | ✅ |

> **Visual Gambar:** Menggunakan kartu ikon vektor **Lucide Icons** berwarna per kategori sehingga tidak pernah tampil teks rusak `"圖片載入中..."`.  
> **Mata Uang:** Tetap menggunakan **`NT$`** dengan pemisah ribuan via `Intl.NumberFormat('zh-TW')`.

---

## D. Audit Perbaikan Masalah Legacy (`問題1`–`問題16`)

| Kode | Masalah Legacy (`legacy/index.html`) | Solusi yang Terpasang | Status |
|---|---|---|:---:|
| `問題1` | Fixed width `1200px` | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` | ✅ |
| `問題2` | `float: right` pada `.cart-icon` | Flexbox pada `Header.tsx` (`flex items-center justify-between`) | ✅ |
| `問題3` | Grid statis `repeat(4, 1fr)` | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | ✅ |
| `問題4` | Media query mobile tidak lengkap | Mobile-first Tailwind breakpoints + drawer `w-full sm:w-96` | ✅ |
| `問題5` | Selektor CSS bersarang berlebihan & SVG rusak | Flat Tailwind utilities + komponen `ProductVisual.tsx` | ✅ |
| `問題6` | Polusi variabel global (`var`) | ES modules + React Hooks + Zustand stores | ✅ |
| `問題7` | `loadProducts()` tanpa error handling | `try/catch` + `ServiceError` + state loading/error + tombol retry | ✅ |
| `問題8` | Manipulasi DOM / `innerHTML` berulang | Declarative React JSX (aman dari XSS) + `useMemo` | ✅ |
| `問題9` | Search tanpa debounce & input HTML hilang | `SearchBar.tsx` + `useDebounce(300ms)` + case-insensitive filter | ✅ |
| `問題10` | Tidak ada feedback saat add to cart | Toast notification via `useToastStore` | ✅ |
| `問題11` | `updateCartDisplay()` query DOM berulang | Reaktif via Zustand selectors + keyed `CartItem` | ✅ |
| `問題12` | `checkout()` memakai `alert()`, tanpa loading/error | `ConfirmDialog` + async spinner + `try/catch` + toast | ✅ |
| `問題13` | Inline `onclick="..."` string HTML | React synthetic event handlers (`onClick`, `onBlur`, `onKeyDown`) | ✅ |
| `問題14` | Listener `window.resize` tanpa debounce | Dihapus seluruhnya (murni CSS responsive) | ✅ |
| `問題15` | `window.load` tanpa error handling | `useEffect` di `useProducts.ts` dengan `try/catch` & cleanup `isCancelled` | ✅ |
| `問題16` | Global listener tanpa cleanup | Cleanup `window.removeEventListener('keydown', ...)` + backdrop handler | ✅ |

---

## E. Audit Fitur Baru: Translate Bahasa (`中文 ↔ Bahasa Indonesia`)

| Aspek | Detail Implementasi | Status |
|---|---|:---:|
| Tombol Toggle Bahasa | Komponen `LanguageSwitcher` (`中文` / `ID`) dengan ikon `Globe` di `Header` | ✅ |
| Persistensi Pilihan Bahasa | `useLanguageStore` (Zustand `persist`, key `boutique-language-storage`) | ✅ |
| Cakupan Terjemahan | Header, SearchBar, 8 nama produk (termasuk item di dalam keranjang yang sudah tersimpan), label kelipatan, tombol, CartDrawer, CartItem, QuantityInput, ConfirmDialog, ToastContainer, error/empty state, ARIA labels, `<html lang>`, dan `document.title` | ✅ |
| Pencarian Lintas Bahasa | Ketik kata kunci Mandarin (`耳機`), Indonesia (`earphone`), maupun kategori (`Audio`) — tetap cocok di kedua bahasa | ✅ |
| Mata Uang | Tetap **`NT$`** sesuai ketentuan data produk asli | ✅ |

---

## F. Catatan Hal yang Terlihat pada Screenshot Sebelumnya
Pada screenshot `localhost:5173` yang Anda kirimkan:
- **Sudah terverifikasi secara visual:** Header responsif bersih, ikon keranjang + badge `0` di kanan, kolom Search Bar dengan indikator `共 8 項精選商品`, grid 4 kolom responsif, 8 produk dengan ikon kategori rapi & harga `NT$` berformat ribuan, serta penanda kelipatan (`每組 2 件`, `每組 5 件`, `(+2)`).
- **Belum terlihat di screenshot (karena drawer/dialog/toast sedang tertutup):** Tampilan `CartDrawer`, `QuantityInput`, `ConfirmDialog` (Remove & Checkout), `ToastContainer`, serta hasil pencarian/empty state — silakan klik untuk menguji secara langsung sesuai panduan di Bagian B.
- **Catatan Overlay Browser:** Bagian tengah bawah screenshot tertutup notifikasi sharing layar (`meet.mplusapp.com is sharing your screen`), bukan berasal dari kode aplikasi.
