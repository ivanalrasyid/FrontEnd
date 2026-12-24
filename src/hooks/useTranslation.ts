import { useCallback } from 'react';
import {
  TRANSLATIONS,
  getTranslatedProductName,
} from '../i18n/translations';
import type { Locale, Translations } from '../i18n/translations';
import { useLanguageStore } from '../store/useLanguageStore';
import type { Product } from '../types';

interface UseTranslationResult {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Translations;
  getProductName: (product: Product) => string;
}

export function useTranslation(): UseTranslationResult {
  const locale = useLanguageStore((state) => state.locale);
  const setLocale = useLanguageStore((state) => state.setLocale);
  const toggleLocale = useLanguageStore((state) => state.toggleLocale);

  const getProductName = useCallback(
    (product: Product) =>
      getTranslatedProductName(product.id, locale, product.name),
    [locale]
  );

  return {
    locale,
    setLocale,
    toggleLocale,
    t: TRANSLATIONS[locale],
    getProductName,
  };
}
