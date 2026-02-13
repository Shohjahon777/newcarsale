/**
 * i18n System
 * 
 * Internationalization system for the application.
 * Supports uz/en/ru languages with per-form translation loading.
 * 
 * Translation files are loaded from:
 *   /public/locales/{lang}/{module}/{form}.json
 * 
 * Legacy translation files can be found in:
 *   carsale/page/lang/{lang}/{module}/{form}.json
 */

export { I18nProvider, useI18n, useTranslations, useFormTranslations, useColumnTranslation } from './provider';
export type { Locale, TranslationRecord, TranslationFunction, I18nContextValue } from './types';

// Re-export translation files
export { authTranslations } from './translations/auth';
export { colorsTranslations } from './translations/colors';
export { commonTranslations } from './translations/common';
export { dashboardTranslations } from './translations/dashboard';
export { navTranslations } from './translations/nav';

