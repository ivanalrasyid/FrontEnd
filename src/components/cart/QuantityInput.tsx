import { Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { normalizeQuantityToStep } from '../../utils/quantity';

interface QuantityInputProps {
  quantity: number;
  step: number;
  minQty: number;
  productName: string;
  onChange: (nextQuantity: number) => void;
  onRequestRemove: () => void;
  onRounded?: (adjustedValue: number) => void;
}

export function QuantityInput({
  quantity,
  step,
  minQty,
  productName,
  onChange,
  onRequestRemove,
  onRounded,
}: QuantityInputProps) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState<string>(String(quantity));

  useEffect(() => {
    setDraft(String(quantity));
  }, [quantity]);

  const commitDraft = (): void => {
    const result = normalizeQuantityToStep(draft, step, minQty);
    setDraft(String(result.value));

    if (result.value !== quantity) {
      onChange(result.value);
    }

    if (result.adjusted) {
      onRounded?.(result.value);
    }
  };

  const handleDecrement = (): void => {
    if (quantity <= minQty) {
      onRequestRemove();
      return;
    }

    const next = Math.max(minQty, quantity - step);
    onChange(next);
  };

  const handleIncrement = (): void => {
    onChange(quantity + step);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      event.preventDefault();
      event.currentTarget.blur();
    } else if (event.key === 'Escape') {
      event.stopPropagation();
      setDraft(String(quantity));
      event.currentTarget.blur();
    }
  };

  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-slate-200 bg-white">
      <button
        type="button"
        onClick={handleDecrement}
        aria-label={
          quantity <= minQty
            ? t.cart.removeAria(productName)
            : t.cart.decreaseAria(productName, step)
        }
        title={
          quantity <= minQty
            ? t.cart.removeTooltip
            : t.cart.decreaseTooltip(step)
        }
        className="flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-400"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <input
        type="number"
        inputMode="numeric"
        min={minQty}
        step={step}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commitDraft}
        onKeyDown={handleKeyDown}
        aria-label={t.cart.quantityInputAria(productName, step)}
        className="h-8 w-12 border-x border-slate-200 bg-slate-50/50 text-center text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-400"
      />

      <button
        type="button"
        onClick={handleIncrement}
        aria-label={t.cart.increaseAria(productName, step)}
        title={t.cart.increaseTooltip(step)}
        className="flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-400"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
