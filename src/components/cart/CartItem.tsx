import { Trash2 } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import type { CartItem as CartItemType, Product } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';
import { ProductVisual } from '../product/ProductVisual';
import { QuantityInput } from './QuantityInput';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, nextQuantity: number) => void;
  onRequestRemove: (product: Product) => void;
  onQuantityRounded: (product: Product, adjustedValue: number) => void;
}

export function CartItem({
  item,
  onUpdateQuantity,
  onRequestRemove,
  onQuantityRounded,
}: CartItemProps) {
  const { t, getProductName } = useTranslation();
  const { product, quantity } = item;
  const displayName = getProductName(product);
  const subtotal = product.price * quantity;

  return (
    <li className="flex gap-3.5 py-4">
      <ProductVisual
        iconKey={product.image}
        category={product.category}
        size="sm"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-900">
              {displayName}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {t.cart.pricePerUnit(formatCurrency(product.price))}
              {product.step > 1
                ? ` · ${t.cart.multipleLabel(product.step)}`
                : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRequestRemove(product)}
            aria-label={t.cart.removeAria(displayName)}
            title={t.cart.removeTooltip}
            className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <QuantityInput
            quantity={quantity}
            step={product.step}
            minQty={product.minQty}
            productName={displayName}
            onChange={(nextQuantity) => onUpdateQuantity(product.id, nextQuantity)}
            onRequestRemove={() => onRequestRemove(product)}
            onRounded={(adjusted) => onQuantityRounded(product, adjusted)}
          />

          <p className="text-sm font-bold text-slate-900">
            {formatCurrency(subtotal)}
          </p>
        </div>
      </div>
    </li>
  );
}
