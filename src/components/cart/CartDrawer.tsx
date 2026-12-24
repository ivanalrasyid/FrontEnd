import { ShoppingBag, ShoppingCart, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import {
  selectTotalPrice,
  selectTotalQuantity,
  useCartStore,
} from '../../store/useCartStore';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';
import { EmptyState } from '../ui/EmptyState';
import { CartItem } from './CartItem';

interface CartDrawerProps {
  onRequestRemove: (product: Product) => void;
  onRequestCheckout: () => void;
  onQuantityRounded: (product: Product, adjustedValue: number) => void;
}

export function CartDrawer({
  onRequestRemove,
  onRequestCheckout,
  onQuantityRounded,
}: CartDrawerProps) {
  const { t } = useTranslation();
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const isCheckingOut = useCartStore((state) => state.isCheckingOut);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const totalQuantity = useCartStore(selectTotalQuantity);
  const totalPrice = useCartStore(selectTotalPrice);

  const handleBackdropClick = (): void => {
    if (!isCheckingOut) {
      closeCart();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-40 transition-opacity duration-300 ${
        isOpen
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal={isOpen}
        aria-label={t.cart.drawerAria}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out sm:w-96 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-slate-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">{t.cart.title}</h2>
            <span
              data-testid="drawer-cart-count"
              className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-600 ring-1 ring-inset ring-rose-200"
            >
              {t.cart.itemCount(totalQuantity)}
            </span>
          </div>

          <button
            type="button"
            onClick={closeCart}
            disabled={isCheckingOut}
            aria-label={t.cart.closeAria}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-2">
          {items.length === 0 ? (
            <div className="flex h-full items-center justify-center py-8">
              <EmptyState
                icon={ShoppingBag}
                title={t.cart.emptyTitle}
                description={t.cart.emptyDescription}
                actionLabel={t.cart.browseProducts}
                onAction={closeCart}
              />
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRequestRemove={onRequestRemove}
                  onQuantityRounded={onQuantityRounded}
                />
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-4">
          <div className="mb-1 flex items-center justify-between text-sm text-slate-600">
            <span>{t.cart.totalQuantityLabel}</span>
            <span className="font-semibold text-slate-900">
              {t.cart.itemCount(totalQuantity)}
            </span>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-base font-semibold text-slate-900">
              {t.cart.totalLabel}
            </span>
            <span className="text-2xl font-bold tracking-tight text-rose-600">
              {formatCurrency(totalPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={onRequestCheckout}
            disabled={items.length === 0 || isCheckingOut}
            className="w-full rounded-xl bg-rose-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
          >
            {t.cart.checkoutButton}
          </button>
        </div>
      </aside>
    </div>
  );
}
