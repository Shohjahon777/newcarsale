/**
 * Application Configuration
 * 
 * Centralized configuration for the entire application.
 * All environment-specific and app-wide constants should be defined here.
 */

// ============================================================================
// Environment Configuration
// ============================================================================

export const ENV = {
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || '',
  // Test environment URL (change to crm.carsale.uz for production)
  backendUrl: process.env.BACKEND_URL || 'https://testcrm.carsale.uz',
  timeout: 30000,
  retryAttempts: 3,
} as const;

// ============================================================================
// Session Configuration
// ============================================================================

export const SESSION_CONFIG = {
  checkInterval: 60000, // 1 minute
  warningThreshold: 300, // 5 minutes before expiry
  storageKeys: {
    theme: 'theme-store',
    language: 'language-store',
    auth: 'auth-token',
  },
} as const;

// ============================================================================
// UI Configuration
// ============================================================================

export const UI_CONFIG = {
  defaultLocale: 'ru' as const,
  supportedLocales: ['ru', 'uz', 'en'] as const,
  defaultTheme: 'light' as const,
  animationDuration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  pagination: {
    defaultLimit: 20,
    limitOptions: [10, 20, 50, 100],
  },
  sidebar: {
    expandedWidth: 288,
    collapsedWidth: 80,
  },
} as const;

// ============================================================================
// Route Configuration
// ============================================================================

export const ROUTES = {
  auth: {
    login: '/login',
    logout: '/logout',
  },
  dashboard: {
    home: '/dashboard',
    intro: '/ap/intro', // Default intro/command-center after login
    colors: '/colors',
    settings: '/settings',
  },
  api: {
    login: 'core/s$logon',
    logout: 'core/s$logout',
    sessionInfo: 'util/session_info',
    changePassword: 'core/s$change_password',
    switchFilial: 'core/s$switch_filial',
  },
} as const;

// ============================================================================
// Type Exports
// ============================================================================

export type Locale = typeof UI_CONFIG.supportedLocales[number];
export type Theme = 'light' | 'dark';
