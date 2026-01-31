// src/stores/language.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Locale = 'ru' | 'uz' | 'en'

interface LanguageState {
    currentLocale: Locale
    setLocale: (locale: Locale) => void
}

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set) => ({
            currentLocale: 'ru',
            setLocale: (locale: Locale) => {
                set({ currentLocale: locale });
            }
        }),
        {
            name: 'language-store',
        }
    )
)

// Translation hook
export function useTranslation<T extends Record<string, unknown>>(translations: Record<Locale, T>) {
    const { currentLocale } = useLanguageStore();
    const t = translations[currentLocale] || translations.ru;
    
    return { t, currentLocale };
}
