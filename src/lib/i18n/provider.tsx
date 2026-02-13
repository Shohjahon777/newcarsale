'use client';

/**
 * i18n Provider
 * 
 * Provides translation context and per-form translation loading.
 */

import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import { useLanguageStore } from '@/stores/language';
import type { Locale, Translations, TranslationFunction, I18nContextValue } from './types';

// ============================================================================
// Context
// ============================================================================

const I18nContext = createContext<I18nContextValue | null>(null);

// ============================================================================
// Translation Cache
// ============================================================================

const translationCache: Record<string, Record<Locale, Translations>> = {};

async function fetchTranslations(formPath: string, locale: Locale): Promise<Translations> {
  const cacheKey = formPath;
  
  // Check cache
  if (translationCache[cacheKey]?.[locale]) {
    return translationCache[cacheKey][locale];
  }
  
  try {
    // Try to load from public/locales
    const [module, ...rest] = formPath.split('/');
    const formName = rest.join('/') || formPath;
    const url = `/locales/${locale}/${module}/${formName}.json`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      // Fallback to empty translations
      console.warn(`Translation file not found: ${url}`);
      return {};
    }
    
    const translations = await response.json();
    
    // Cache it
    if (!translationCache[cacheKey]) {
      translationCache[cacheKey] = {} as Record<Locale, Translations>;
    }
    translationCache[cacheKey][locale] = translations;
    
    return translations;
  } catch (error) {
    console.warn(`Failed to load translations for ${formPath}/${locale}:`, error);
    return {};
  }
}

// ============================================================================
// Common Translations (always available)
// ============================================================================

const commonTranslations: Record<Locale, Translations> = {
  ru: {
    adding: 'Добавить',
    editing: 'Редактировать',
    save: 'Сохранить',
    cancel: 'Отмена',
    close: 'Закрыть',
    delete: 'Удалить',
    export: 'Экспорт',
    search: 'Поиск',
    select: 'Выбрать',
    active: 'Активный',
    passive: 'Неактивный',
    state: 'Статус',
    'delete $1 row(s)?': 'Удалить $1 запись(ей)?',
    'saved successfully': 'Успешно сохранено',
    'no data': 'Нет данных',
    'loading': 'Загрузка...',
    'error': 'Ошибка',
    'confirm': 'Подтвердить',
    'yes': 'Да',
    'no': 'Нет',
  },
  en: {
    adding: 'Add',
    editing: 'Edit',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    delete: 'Delete',
    export: 'Export',
    search: 'Search',
    select: 'Select',
    active: 'Active',
    passive: 'Inactive',
    state: 'Status',
    'delete $1 row(s)?': 'Delete $1 row(s)?',
    'saved successfully': 'Saved successfully',
    'no data': 'No data',
    'loading': 'Loading...',
    'error': 'Error',
    'confirm': 'Confirm',
    'yes': 'Yes',
    'no': 'No',
  },
  uz: {
    adding: 'Qo\'shish',
    editing: 'Tahrirlash',
    save: 'Saqlash',
    cancel: 'Bekor qilish',
    close: 'Yopish',
    delete: 'O\'chirish',
    export: 'Eksport',
    search: 'Qidirish',
    select: 'Tanlash',
    active: 'Faol',
    passive: 'Nofaol',
    state: 'Holat',
    'delete $1 row(s)?': '$1 ta yozuvni o\'chirishni tasdiqlaysizmi?',
    'saved successfully': 'Muvaffaqiyatli saqlandi',
    'no data': 'Ma\'lumot yo\'q',
    'loading': 'Yuklanmoqda...',
    'error': 'Xatolik',
    'confirm': 'Tasdiqlash',
    'yes': 'Ha',
    'no': 'Yo\'q',
  },
};

// ============================================================================
// Provider Component
// ============================================================================

interface I18nProviderProps {
  children: React.ReactNode;
  defaultFormPath?: string;
}

export function I18nProvider({ children, defaultFormPath }: I18nProviderProps) {
  const { currentLocale, setLocale } = useLanguageStore();
  const [formPath, setFormPath] = useState<string | null>(defaultFormPath || null);
  const [formTranslations, setFormTranslations] = useState<Translations>({});
  const [isLoading, setIsLoading] = useState(false);

  // Load translations when form path or locale changes
  const loadFormTranslations = useCallback(async (path: string) => {
    setFormPath(path);
    setIsLoading(true);
    
    try {
      const translations = await fetchTranslations(path, currentLocale);
      setFormTranslations(translations);
    } catch (error) {
      console.error('Failed to load translations:', error);
      setFormTranslations({});
    } finally {
      setIsLoading(false);
    }
  }, [currentLocale]);

  // Reload when locale changes
  useEffect(() => {
    if (formPath) {
      loadFormTranslations(formPath);
    }
  }, [currentLocale, formPath, loadFormTranslations]);

  // Merged translations (common + form-specific)
  const translations = useMemo(() => ({
    ...commonTranslations[currentLocale],
    ...formTranslations,
  }), [currentLocale, formTranslations]);

  // Translation function
  const t: TranslationFunction = useCallback((key: string, ...args: (string | number)[]) => {
    let value = translations[key] || key;
    
    // Replace $1, $2, etc. with arguments
    args.forEach((arg, index) => {
      value = value.replace(`$${index + 1}`, String(arg));
    });
    
    return value;
  }, [translations]);

  const contextValue: I18nContextValue = {
    locale: currentLocale,
    setLocale,
    t,
    translations,
    isLoading,
    formPath,
    loadFormTranslations,
  };

  return (
    <I18nContext.Provider value={contextValue}>
      {children}
    </I18nContext.Provider>
  );
}

// ============================================================================
// Hooks
// ============================================================================

/**
 * Hook to access i18n context
 */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  
  return context;
}

/**
 * Hook to use a translation record (Record<Locale, T>) for the current locale.
 * Returns the object of translated strings for the current language.
 *
 * Usage:
 *   const t = useTranslations(colorsTranslations);
 *   t.pageTitle // 'Colors' | 'Цвета' | 'Ranglar'
 */
export function useTranslations<T extends object>(
  record: Record<Locale, T>
): T {
  const { currentLocale } = useLanguageStore();
  return (record[currentLocale] ?? record.ru ?? record.en ?? record.uz) as T;
}

/**
 * Hook to load and use translations for a specific form
 */
export function useFormTranslations(formPath: string) {
  const { t, locale, isLoading, loadFormTranslations, formPath: currentFormPath } = useI18n();
  
  // Load translations for this form if not already loaded
  useEffect(() => {
    if (formPath && formPath !== currentFormPath) {
      loadFormTranslations(formPath);
    }
  }, [formPath, currentFormPath, loadFormTranslations]);
  
  return { t, locale, isLoading };
}

/**
 * Hook to translate table column headers
 * 
 * Usage:
 *   const tCol = useColumnTranslation();
 *   tCol('code') -> t('table.code') or 'Code'
 */
export function useColumnTranslation() {
  const { t } = useI18n();
  
  return useCallback((columnName: string) => {
    const key = `table.${columnName}`;
    const translated = t(key);
    
    // If no translation found, convert snake_case to Title Case
    if (translated === key) {
      return columnName
        .replace(/_/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
    }
    
    return translated;
  }, [t]);
}
