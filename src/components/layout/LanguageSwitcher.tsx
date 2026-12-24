import { Globe } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import type { Locale } from '../../i18n/translations';

const LOCALE_OPTIONS: readonly { value: Locale; label: string; title: string }[] = [
  { value: 'zh-TW', label: '中文', title: '繁體中文 (Traditional Chinese)' },
  { value: 'id', label: 'ID', title: 'Bahasa Indonesia' },
];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t.header.languageSwitcherAria}
      className="inline-flex shrink-0 items-center rounded-xl border border-slate-200 bg-slate-100/80 p-1"
    >
      <Globe
        className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-slate-500 sm:block"
        aria-hidden="true"
      />
      {LOCALE_OPTIONS.map((option) => {
        const isActive = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLocale(option.value)}
            aria-pressed={isActive}
            title={option.title}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-slate-400 ${
              isActive
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
