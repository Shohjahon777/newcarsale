/**
 * i18n Type Definitions
 */

export type Locale = 'ru' | 'en' | 'uz';

/** Record of translations per locale (e.g. { ru: {...}, uz: {...}, en: {...} }) */
export type TranslationRecord<T> = Record<Locale, T>;

export type TranslationValue = string;

export type Translations = Record<string, TranslationValue>;

/**
 * Translation function that supports parameterized strings.
 * 
 * Usage:
 *   t('adding') -> 'Добавить'
 *   t('delete $1 row(s)?', 5) -> 'Удалить 5 записей?'
 */
export type TranslationFunction = (key: string, ...args: (string | number)[]) => string;

export interface I18nContextValue {
  /** Current locale */
  locale: Locale;
  
  /** Change locale */
  setLocale: (locale: Locale) => void;
  
  /** Translation function for current form */
  t: TranslationFunction;
  
  /** Get raw translations object */
  translations: Translations;
  
  /** Check if translations are loading */
  isLoading: boolean;
  
  /** Current form path */
  formPath: string | null;
  
  /** Load translations for a specific form */
  loadFormTranslations: (formPath: string) => Promise<void>;
}

/**
 * Common translation keys used across the app.
 * Index signature allows any key from translation JSON files.
 */
export interface CommonTranslations {
  [key: string]: string;
}

/** Per-module translation interfaces (allow any key from JSON) */
export interface AuthTranslations {
  [key: string]: string;
}
export interface ColorsTranslations {
  [key: string]: string;
}
export interface DashboardTranslations {
  [key: string]: string;
}
export interface NavTranslations {
  [key: string]: string | Record<string, string>;
}
