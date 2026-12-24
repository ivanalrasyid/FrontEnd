import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Locale } from '../i18n/translations';

interface LanguageState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      locale: 'zh-TW',
      setLocale: (locale) => set({ locale }),
      toggleLocale: () =>
        set((state) => ({
          locale: state.locale === 'zh-TW' ? 'id' : 'zh-TW',
        })),
    }),
    {
      name: 'boutique-language-storage',
      version: 1,
    }
  )
);
