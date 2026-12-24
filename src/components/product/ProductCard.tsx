import { Plus } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';
import { ProductVisual, getCategoryBadgeClass } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { t, getProductName } = useTranslation();
  const badgeClass = getCategoryBadgeClass(product.category);
  const displayName = getProductName(product);

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <ProductVisual
        iconKey={product.image}
        category={product.category}
        size="lg"
      />

      <div className="mt-4 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${badgeClass}`}
        >
          {product.category}
        </span>
        <span className="text-xs font-medium text-slate-500">
          {product.step > 1
            ? t.product.multipleUnit(product.step)
            : t.product.singleUnit}
        </span>
      </div>

      <h2 className="mt-2.5 text-base font-semibold text-slate-900">
        {displayName}
      </h2>

      <p className="mt-1.5 text-xl font-bold tracking-tight text-rose-600">
        {formatCurrency(product.price)}
      </p>

      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 active:scale-[0.98] xl:text-sm"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {t.product.addToCart}
            {product.step > 1 ? ` (+${product.step})` : ''}
          </span>
        </button>
      </div>
    </article>
  );
}
