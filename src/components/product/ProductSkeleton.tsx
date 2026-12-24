import { useTranslation } from '../../hooks/useTranslation';

interface ProductSkeletonProps {
  count?: number;
}

export function ProductSkeleton({ count = 8 }: ProductSkeletonProps) {
  const { t } = useTranslation();

  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      aria-label={t.product.loadingAria}
      aria-busy="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="h-44 w-full rounded-xl bg-slate-200" />
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="h-5 w-16 rounded-full bg-slate-200" />
            <div className="h-4 w-14 rounded bg-slate-200" />
          </div>
          <div className="mt-3 h-5 w-3/4 rounded bg-slate-200" />
          <div className="mt-2 h-6 w-1/2 rounded bg-slate-200" />
          <div className="mt-4 h-10 w-full rounded-xl bg-slate-200" />
        </div>
      ))}
    </div>
  );
}
