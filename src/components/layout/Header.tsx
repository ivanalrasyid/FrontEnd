import { ShoppingCart, Store } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { selectTotalQuantity, useCartStore } from '../../store/useCartStore';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const totalQuantity = useCartStore(selectTotalQuantity);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm"
            aria-hidden="true"
          >
            <Store className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {t.header.brandName}
            </h1>
            <p className="hidden truncate text-xs text-slate-500 sm:block">
              {t.header.subtitle}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleCart}
            aria-label={t.header.cartButtonAria(totalQuantity)}
            className="relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-rose-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 active:scale-[0.98] sm:px-4"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.header.cartLabel}</span>
            <span
              data-testid="header-cart-count"
              className="inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-xs font-bold leading-none text-rose-600 shadow-sm"
            >
              {totalQuantity}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
