import { Search, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  resultCount: number;
  totalCount: number;
  isDebouncing: boolean;
}

export function SearchBar({
  value,
  onChange,
  onClear,
  resultCount,
  totalCount,
  isDebouncing,
}: SearchBarProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-md">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.search.placeholder}
          aria-label={t.search.inputAria}
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition-colors focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
        {value ? (
          <button
            type="button"
            onClick={onClear}
            aria-label={t.search.clearAria}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <p className="text-xs font-medium text-slate-500">
        {isDebouncing ? (
          <span>{t.search.searching}</span>
        ) : value.trim() ? (
          <span className="font-semibold text-slate-700">
            {t.search.foundCount(resultCount, totalCount)}
          </span>
        ) : (
          <span>{t.search.totalCount(totalCount)}</span>
        )}
      </p>
    </div>
  );
}
