import { AlertCircle, SearchX } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import type { Product } from '../../types';
import { EmptyState } from '../ui/EmptyState';
import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  onAddToCart: (product: Product) => void;
  onClearSearch: () => void;
  onRetry: () => void;
}

export function ProductGrid({
  products,
  isLoading,
  error,
  searchQuery,
  onAddToCart,
  onClearSearch,
  onRetry,
}: ProductGridProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return <ProductSkeleton count={8} />;
  }

  if (error) {
    return (
      <EmptyState
        icon={AlertCircle}
        title={t.product.loadErrorTitle}
        description={error}
        actionLabel={t.product.retry}
        onAction={onRetry}
        variant="error"
      />
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title={t.product.notFoundTitle}
        description={
          searchQuery.trim()
            ? t.product.notFoundDescription(searchQuery.trim())
            : t.product.noProductsDescription
        }
        actionLabel={searchQuery.trim() ? t.product.clearSearch : undefined}
        onAction={searchQuery.trim() ? onClearSearch : undefined}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
