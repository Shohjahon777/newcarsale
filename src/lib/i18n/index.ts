/**
 * Internationalization Module
 * 
 * Exports all translations and provides the useTranslation hook.
 */

// Types
export * from './types';

// Translations
export { commonTranslations } from './translations/common';
export { navTranslations } from './translations/nav';
export { dashboardTranslations } from './translations/dashboard';
export { authTranslations } from './translations/auth';
export { colorsTranslations } from './translations/colors';

// Re-export the hook from the store
import { useLanguageStore } from '@/stores/language';
import type { Locale, TranslationRecord } from './types';

/**
 * Custom hook for using translations with a specific translation record
 */
export function useTranslations<T>(translations: TranslationRecord<T>): T {
  const { currentLocale } = useLanguageStore();
  return translations[currentLocale] || translations.ru;
}

/**
 * Get translation for a specific locale
 */
export function getTranslation<T>(
  translations: TranslationRecord<T>,
  locale: Locale
): T {
  return translations[locale] || translations.ru;
}
