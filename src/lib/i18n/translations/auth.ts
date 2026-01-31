/**
 * Authentication Translations
 */

import type { AuthTranslations, TranslationRecord } from '../types';

export const authTranslations: TranslationRecord<AuthTranslations> = {
  ru: {
    loginTitle: 'Вход в DealerApps',
    loginSubtitle: 'Введите данные для доступа к системе',
    usernamePlaceholder: 'Имя пользователя (латиница)',
    passwordPlaceholder: 'Пароль',
    usernameHint: 'Используйте только латинские буквы и цифры',
    rememberMe: 'Запомнить меня',
    loginButton: 'Войти в систему',
    loggingIn: 'Вход...',
    sessionExpired: 'Ваша сессия истекла. Пожалуйста, войдите снова.',
    fillAllFields: 'Пожалуйста, заполните все поля',
    loginError: 'Неверное имя пользователя или пароль',
    footer: '© 2025 DealerApps • Защищено шифрованием',
  },
  uz: {
    loginTitle: 'DealerApps\'ga kirish',
    loginSubtitle: 'Tizimga kirish uchun ma\'lumotlarni kiriting',
    usernamePlaceholder: 'Foydalanuvchi nomi (lotin)',
    passwordPlaceholder: 'Parol',
    usernameHint: 'Faqat lotin harflari va raqamlardan foydalaning',
    rememberMe: 'Meni eslab qol',
    loginButton: 'Tizimga kirish',
    loggingIn: 'Kirish...',
    sessionExpired: 'Sessiya muddati tugadi. Iltimos, qayta kiring.',
    fillAllFields: 'Iltimos, barcha maydonlarni to\'ldiring',
    loginError: 'Noto\'g\'ri foydalanuvchi nomi yoki parol',
    footer: '© 2025 DealerApps • Shifrlangan',
  },
  en: {
    loginTitle: 'Sign in to DealerApps',
    loginSubtitle: 'Enter your credentials to access the system',
    usernamePlaceholder: 'Username (Latin letters)',
    passwordPlaceholder: 'Password',
    usernameHint: 'Use only Latin letters and numbers',
    rememberMe: 'Remember me',
    loginButton: 'Sign In',
    loggingIn: 'Signing in...',
    sessionExpired: 'Your session has expired. Please sign in again.',
    fillAllFields: 'Please fill in all fields',
    loginError: 'Invalid username or password',
    footer: '© 2025 DealerApps • Encrypted',
  },
};
