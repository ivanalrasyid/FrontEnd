import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/cart/CartDrawer';
import { Header } from './components/layout/Header';
import { ProductGrid } from './components/product/ProductGrid';
import { SearchBar } from './components/product/SearchBar';
import { ConfirmDialog } from './components/ui/ConfirmDialog';
import { ToastContainer } from './components/ui/ToastContainer';
import { useDebounce } from './hooks/useDebounce';
import { useProducts } from './hooks/useProducts';
import { useTranslation } from './hooks/useTranslation';
import { getAllProductNames } from './i18n/translations';
import { ServiceError, submitCheckout } from './services/productService';
import {
  selectTotalPrice,
  selectTotalQuantity,
  useCartStore,
} from './store/useCartStore';
import { useToastStore } from './store/useToastStore';
import type { ConfirmDialogState, Product } from './types';
import { formatCurrency } from './utils/formatCurrency';

export function App() {
  const { products, isLoading, errorCode, refetch } = useProducts();
  const { locale, t, getProductName } = useTranslation();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedQuery = useDebounce(searchQuery, 300);

  const [dialog, setDialog] = useState<ConfirmDialogState>(null);

  const items = useCartStore((state) => state.items);
  const isCartOpen = useCartStore((state) => state.isOpen);
  const isCheckingOut = useCartStore((state) => state.isCheckingOut);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const closeCart = useCartStore((state) => state.closeCart);
  const setCheckingOut = useCartStore((state) => state.setCheckingOut);
  const totalQuantity = useCartStore(selectTotalQuantity);
  const totalPrice = useCartStore(selectTotalPrice);

  const addToast = useToastStore((state) => state.addToast);

  // Keep <html lang> and document title in sync with the active locale
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.pageTitle;
  }, [locale, t.meta.pageTitle]);

  const isDebouncing = searchQuery.trim() !== debouncedQuery.trim();

  // Search matches Chinese name, Indonesian name, and category regardless of active locale
  const filteredProducts = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();
    if (!normalized) return products;

    return products.filter((product) => {
      const names = getAllProductNames(product.id, product.name);
      return (
        names.some((name) => name.toLowerCase().includes(normalized)) ||
        product.category.toLowerCase().includes(normalized)
      );
    });
  }, [products, debouncedQuery]);

  // Layered Escape handling: close topmost dialog first, then cart drawer
  useEffect(() => {
    if (!dialog && !isCartOpen) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || isCheckingOut) return;

      if (dialog) {
        setDialog(null);
      } else if (isCartOpen) {
        closeCart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dialog, isCartOpen, isCheckingOut, closeCart]);

  const handleAddToCart = useCallback(
    (product: Product) => {
      addItem(product);
      addToast(t.toast.added(getProductName(product), product.step), 'success');
    },
    [addItem, addToast, getProductName, t]
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const handleRequestRemove = useCallback((product: Product) => {
    setDialog({ mode: 'remove', targetProduct: product });
  }, []);

  const handleRequestCheckout = useCallback(() => {
    if (items.length === 0) {
      addToast(t.toast.emptyCartWarning, 'warning');
      return;
    }
    setDialog({ mode: 'checkout' });
  }, [items.length, addToast, t]);

  const handleQuantityRounded = useCallback(
    (product: Product, adjustedValue: number) => {
      addToast(
        t.toast.rounded(getProductName(product), product.step, adjustedValue),
        'info'
      );
    },
    [addToast, getProductName, t]
  );

  const handleCancelDialog = useCallback(() => {
    if (!isCheckingOut) {
      setDialog(null);
    }
  }, [isCheckingOut]);

  const handleConfirmDialog = useCallback(async () => {
    if (!dialog) return;

    if (dialog.mode === 'remove') {
      removeItem(dialog.targetProduct.id);
      addToast(t.toast.removed(getProductName(dialog.targetProduct)), 'info');
      setDialog(null);
      return;
    }

    setCheckingOut(true);
    try {
      const receipt = await submitCheckout(items);
      clearCart();
      setDialog(null);
      closeCart();
      addToast(
        t.toast.checkoutSuccess(
          receipt.orderId,
          receipt.totalQuantity,
          formatCurrency(receipt.totalPrice)
        ),
        'success',
        4500
      );
    } catch (err) {
      const message =
        err instanceof ServiceError && err.code === 'EMPTY_CART_ERROR'
          ? t.toast.emptyCartError
          : t.toast.checkoutErrorFallback;
      addToast(message, 'error', 4000);
    } finally {
      setCheckingOut(false);
    }
  }, [
    dialog,
    items,
    removeItem,
    clearCart,
    closeCart,
    setCheckingOut,
    addToast,
    getProductName,
    t,
  ]);

  const productLoadError = errorCode ? t.product.loadErrorFallback : null;

  const removeItemQty =
    dialog?.mode === 'remove'
      ? items.find((item) => item.product.id === dialog.targetProduct.id)
          ?.quantity ?? dialog.targetProduct.minQty
      : 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <section className="mb-6" aria-label={t.search.inputAria}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={handleClearSearch}
            resultCount={filteredProducts.length}
            totalCount={products.length}
            isDebouncing={isDebouncing}
          />
        </section>

        <section aria-label={t.header.brandName}>
          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            error={productLoadError}
            searchQuery={debouncedQuery}
            onAddToCart={handleAddToCart}
            onClearSearch={handleClearSearch}
            onRetry={refetch}
          />
        </section>
      </main>

      <CartDrawer
        onRequestRemove={handleRequestRemove}
        onRequestCheckout={handleRequestCheckout}
        onQuantityRounded={handleQuantityRounded}
      />

      <ConfirmDialog
        isOpen={dialog !== null}
        title={
          dialog?.mode === 'remove'
            ? t.dialog.removeTitle
            : t.dialog.checkoutTitle
        }
        description={
          dialog?.mode === 'remove' ? (
            <p>
              {t.dialog.removeMessage.before}
              <strong className="font-semibold text-slate-900">
                {t.dialog.removeMessage.formatName(
                  getProductName(dialog.targetProduct)
                )}
              </strong>
              {t.dialog.removeMessage.after(removeItemQty)}
            </p>
          ) : (
            <div className="space-y-3">
              <p>{t.dialog.checkoutDescription}</p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>{t.dialog.checkoutTotalQuantity}</span>
                  <span className="font-semibold text-slate-900">
                    {t.cart.itemCount(totalQuantity)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2">
                  <span className="font-medium text-slate-700">
                    {t.dialog.checkoutTotalPrice}
                  </span>
                  <span className="text-lg font-bold text-rose-600">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          )
        }
        confirmLabel={
          dialog?.mode === 'remove'
            ? t.dialog.removeConfirm
            : isCheckingOut
              ? t.dialog.checkoutProcessing
              : t.dialog.checkoutConfirm
        }
        variant={dialog?.mode === 'remove' ? 'danger' : 'primary'}
        isLoading={isCheckingOut}
        onConfirm={() => {
          void handleConfirmDialog();
        }}
        onCancel={handleCancelDialog}
      />

      <ToastContainer />
    </div>
  );
}
