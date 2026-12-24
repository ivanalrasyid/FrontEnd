export type Locale = 'zh-TW' | 'id';

export interface Translations {
  meta: {
    pageTitle: string;
  };
  header: {
    brandName: string;
    subtitle: string;
    cartLabel: string;
    cartButtonAria: (count: number) => string;
    languageSwitcherAria: string;
  };
  search: {
    placeholder: string;
    inputAria: string;
    clearAria: string;
    searching: string;
    foundCount: (count: number, total: number) => string;
    totalCount: (total: number) => string;
  };
  product: {
    singleUnit: string;
    multipleUnit: (step: number) => string;
    addToCart: string;
    loadingAria: string;
    loadErrorTitle: string;
    loadErrorFallback: string;
    retry: string;
    notFoundTitle: string;
    notFoundDescription: (query: string) => string;
    noProductsDescription: string;
    clearSearch: string;
  };
  cart: {
    drawerAria: string;
    title: string;
    itemCount: (count: number) => string;
    closeAria: string;
    emptyTitle: string;
    emptyDescription: string;
    browseProducts: string;
    pricePerUnit: (formattedPrice: string) => string;
    multipleLabel: (step: number) => string;
    removeAria: (productName: string) => string;
    removeTooltip: string;
    decreaseAria: (productName: string, step: number) => string;
    decreaseTooltip: (step: number) => string;
    increaseAria: (productName: string, step: number) => string;
    increaseTooltip: (step: number) => string;
    quantityInputAria: (productName: string, step: number) => string;
    totalQuantityLabel: string;
    totalLabel: string;
    checkoutButton: string;
  };
  dialog: {
    cancel: string;
    closeAria: string;
    removeTitle: string;
    removeConfirm: string;
    removeMessage: {
      before: string;
      formatName: (name: string) => string;
      after: (qty: number) => string;
    };
    checkoutTitle: string;
    checkoutDescription: string;
    checkoutTotalQuantity: string;
    checkoutTotalPrice: string;
    checkoutConfirm: string;
    checkoutProcessing: string;
  };
  toast: {
    closeAria: string;
    added: (name: string, step: number) => string;
    emptyCartWarning: string;
    removed: (name: string) => string;
    rounded: (name: string, step: number, adjustedValue: number) => string;
    checkoutSuccess: (orderId: string, qty: number, formattedPrice: string) => string;
    checkoutErrorFallback: string;
    emptyCartError: string;
  };
}

export const PRODUCT_NAME_TRANSLATIONS: Record<number, Record<Locale, string>> = {
  1: { 'zh-TW': '無線藍牙耳機', id: 'Earphone Bluetooth Nirkabel' },
  2: { 'zh-TW': '智慧手錶', id: 'Jam Tangan Pintar' },
  3: { 'zh-TW': '便攜式充電器', id: 'Pengisi Daya Portabel' },
  4: { 'zh-TW': '無線滑鼠', id: 'Mouse Nirkabel' },
  5: { 'zh-TW': '機械鍵盤', id: 'Keyboard Mekanikal' },
  6: { 'zh-TW': '網路攝影機', id: 'Kamera Web' },
  7: { 'zh-TW': 'USB隨身碟', id: 'Flashdisk USB' },
  8: { 'zh-TW': '桌面擴音器', id: 'Speaker Desktop' },
};

export function getTranslatedProductName(
  productId: number,
  locale: Locale,
  fallbackName: string
): string {
  return PRODUCT_NAME_TRANSLATIONS[productId]?.[locale] ?? fallbackName;
}

export function getAllProductNames(
  productId: number,
  fallbackName: string
): string[] {
  const entry = PRODUCT_NAME_TRANSLATIONS[productId];
  if (!entry) return [fallbackName];
  return [entry['zh-TW'], entry.id];
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  'zh-TW': {
    meta: {
      pageTitle: '精品商店 — Boutique Store',
    },
    header: {
      brandName: '精品商店',
      subtitle: '精選 3C 配件與生活科技',
      cartLabel: '購物車',
      cartButtonAria: (count) => `開啟購物車，目前共 ${count} 件商品`,
      languageSwitcherAria: '切換語言',
    },
    search: {
      placeholder: '搜尋商品名稱或分類（例：耳機、Audio、USB）...',
      inputAria: '搜尋商品',
      clearAria: '清除搜尋關鍵字',
      searching: '搜尋中...',
      foundCount: (count, total) => `找到 ${count} / ${total} 項商品`,
      totalCount: (total) => `共 ${total} 項精選商品`,
    },
    product: {
      singleUnit: '單件販售',
      multipleUnit: (step) => `每組 ${step} 件`,
      addToCart: '加入購物車',
      loadingAria: '商品載入中',
      loadErrorTitle: '無法載入商品',
      loadErrorFallback: '無法載入商品資料，請稍後再試。',
      retry: '重新載入',
      notFoundTitle: '找不到符合的商品',
      notFoundDescription: (query) =>
        `沒有與「${query}」相符的名稱或分類，請嘗試其他關鍵字。`,
      noProductsDescription: '目前沒有可顯示的商品。',
      clearSearch: '清除搜尋條件',
    },
    cart: {
      drawerAria: '購物車內容',
      title: '購物車',
      itemCount: (count) => `${count} 件`,
      closeAria: '關閉購物車',
      emptyTitle: '購物車是空的',
      emptyDescription: '快去挑選喜歡的商品加入購物車吧！',
      browseProducts: '瀏覽商品',
      pricePerUnit: (formattedPrice) => `${formattedPrice} / 件`,
      multipleLabel: (step) => `倍數 ${step}`,
      removeAria: (productName) => `從購物車移除 ${productName}`,
      removeTooltip: '移除商品',
      decreaseAria: (productName, step) => `減少 ${productName} 數量 ${step}`,
      decreaseTooltip: (step) => `減少 ${step}`,
      increaseAria: (productName, step) => `增加 ${productName} 數量 ${step}`,
      increaseTooltip: (step) => `增加 ${step}`,
      quantityInputAria: (productName, step) =>
        `${productName} 數量（每單位 ${step}）`,
      totalQuantityLabel: '商品總數',
      totalLabel: '總計',
      checkoutButton: '前往結帳',
    },
    dialog: {
      cancel: '取消',
      closeAria: '關閉對話框',
      removeTitle: '確認移除商品',
      removeConfirm: '確定移除',
      removeMessage: {
        before: '確定要從購物車移除 ',
        formatName: (name) => `「${name}」`,
        after: (qty) => `（目前數量：${qty} 件）嗎？`,
      },
      checkoutTitle: '確認結帳',
      checkoutDescription: '請確認您的訂單摘要，送出後將完成本次結帳：',
      checkoutTotalQuantity: '商品總數量',
      checkoutTotalPrice: '應付總金額',
      checkoutConfirm: '確認結帳',
      checkoutProcessing: '結帳處理中...',
    },
    toast: {
      closeAria: '關閉通知',
      added: (name, step) => `已加入「${name}」× ${step} 至購物車`,
      emptyCartWarning: '購物車是空的，請先加入商品。',
      removed: (name) => `已從購物車移除「${name}」`,
      rounded: (name, step, adjustedValue) =>
        `「${name}」數量須為 ${step} 的倍數，已自動調整為 ${adjustedValue}`,
      checkoutSuccess: (orderId, qty, formattedPrice) =>
        `結帳成功！訂單 ${orderId}（共 ${qty} 件，${formattedPrice}）`,
      checkoutErrorFallback: '結帳失敗，請稍後再試。',
      emptyCartError: '購物車是空的，無法結帳。',
    },
  },
  id: {
    meta: {
      pageTitle: 'Toko Butik — Keranjang Belanja',
    },
    header: {
      brandName: 'Toko Butik',
      subtitle: 'Aksesori 3C & Teknologi Pilihan',
      cartLabel: 'Keranjang',
      cartButtonAria: (count) => `Buka keranjang, saat ini ${count} item`,
      languageSwitcherAria: 'Ganti bahasa',
    },
    search: {
      placeholder: 'Cari nama produk atau kategori (mis. Earphone, Audio, USB)...',
      inputAria: 'Cari produk',
      clearAria: 'Hapus kata kunci pencarian',
      searching: 'Mencari...',
      foundCount: (count, total) => `Ditemukan ${count} / ${total} produk`,
      totalCount: (total) => `Total ${total} produk pilihan`,
    },
    product: {
      singleUnit: 'Satuan',
      multipleUnit: (step) => `Kelipatan ${step}`,
      addToCart: 'Tambah ke Keranjang',
      loadingAria: 'Memuat produk',
      loadErrorTitle: 'Gagal Memuat Produk',
      loadErrorFallback: 'Tidak dapat memuat data produk. Silakan coba lagi.',
      retry: 'Muat Ulang',
      notFoundTitle: 'Produk Tidak Ditemukan',
      notFoundDescription: (query) =>
        `Tidak ada nama produk atau kategori yang cocok dengan "${query}". Coba kata kunci lain.`,
      noProductsDescription: 'Belum ada produk yang dapat ditampilkan.',
      clearSearch: 'Hapus Pencarian',
    },
    cart: {
      drawerAria: 'Isi keranjang belanja',
      title: 'Keranjang',
      itemCount: (count) => `${count} item`,
      closeAria: 'Tutup keranjang',
      emptyTitle: 'Keranjang Kosong',
      emptyDescription: 'Yuk, pilih produk favorit dan tambahkan ke keranjang!',
      browseProducts: 'Lihat Produk',
      pricePerUnit: (formattedPrice) => `${formattedPrice} / pcs`,
      multipleLabel: (step) => `Kelipatan ${step}`,
      removeAria: (productName) => `Hapus ${productName} dari keranjang`,
      removeTooltip: 'Hapus produk',
      decreaseAria: (productName, step) =>
        `Kurangi jumlah ${productName} sebanyak ${step}`,
      decreaseTooltip: (step) => `Kurangi ${step}`,
      increaseAria: (productName, step) =>
        `Tambah jumlah ${productName} sebanyak ${step}`,
      increaseTooltip: (step) => `Tambah ${step}`,
      quantityInputAria: (productName, step) =>
        `Jumlah ${productName} (kelipatan ${step})`,
      totalQuantityLabel: 'Total Kuantitas',
      totalLabel: 'Total',
      checkoutButton: 'Checkout',
    },
    dialog: {
      cancel: 'Batal',
      closeAria: 'Tutup dialog',
      removeTitle: 'Konfirmasi Hapus Produk',
      removeConfirm: 'Ya, Hapus',
      removeMessage: {
        before: 'Yakin ingin menghapus ',
        formatName: (name) => `"${name}"`,
        after: (qty) => ` dari keranjang (jumlah saat ini: ${qty} item)?`,
      },
      checkoutTitle: 'Konfirmasi Checkout',
      checkoutDescription:
        'Periksa ringkasan pesanan Anda sebelum menyelesaikan checkout:',
      checkoutTotalQuantity: 'Total Kuantitas',
      checkoutTotalPrice: 'Total Pembayaran',
      checkoutConfirm: 'Konfirmasi Checkout',
      checkoutProcessing: 'Memproses checkout...',
    },
    toast: {
      closeAria: 'Tutup notifikasi',
      added: (name, step) => `"${name}" × ${step} ditambahkan ke keranjang`,
      emptyCartWarning:
        'Keranjang masih kosong, silakan tambahkan produk terlebih dahulu.',
      removed: (name) => `"${name}" dihapus dari keranjang`,
      rounded: (name, step, adjustedValue) =>
        `Jumlah "${name}" harus kelipatan ${step}, disesuaikan menjadi ${adjustedValue}`,
      checkoutSuccess: (orderId, qty, formattedPrice) =>
        `Checkout berhasil! Pesanan ${orderId} (${qty} item, ${formattedPrice})`,
      checkoutErrorFallback: 'Checkout gagal, silakan coba lagi.',
      emptyCartError: 'Keranjang kosong, tidak dapat melakukan checkout.',
    },
  },
};
