/**
 * Internationalization Types
 * 
 * Type definitions for the translation system.
 */

import type { Locale } from '@/config';

export type { Locale };

export type TranslationRecord<T> = Record<Locale, T>;

/**
 * Common translations used across the application
 */
export interface CommonTranslations {
  // Actions
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  add: string;
  create: string;
  update: string;
  close: string;
  confirm: string;
  search: string;
  filter: string;
  clear: string;
  refresh: string;
  back: string;
  next: string;
  previous: string;
  submit: string;
  reset: string;
  
  // States
  loading: string;
  saving: string;
  deleting: string;
  error: string;
  success: string;
  warning: string;
  info: string;
  
  // Common Labels
  name: string;
  code: string;
  description: string;
  status: string;
  active: string;
  inactive: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  actions: string;
  details: string;
  
  // Pagination
  showing: string;
  of: string;
  entries: string;
  page: string;
  
  // Confirmation
  confirmDelete: string;
  confirmDeleteMultiple: string;
  unsavedChanges: string;
  
  // Empty States
  noData: string;
  noResults: string;
}

/**
 * Navigation translations
 */
export interface NavTranslations {
  dashboard: string;
  colors: string;
  settings: string;
  appTitle: string;
  appSubtitle: string;
  categories: {
    main: string;
    settings: string;
    reports: string;
    other: string;
  };
  profile: {
    admin: string;
    activeSession: string;
  };
  theme: {
    light: string;
    dark: string;
  };
  loading: string;
  logoutButton: string;
  searchPlaceholder: string;
}

/**
 * Dashboard translations
 */
export interface DashboardTranslations {
  pageTitle: string;
  pageSubtitle: string;
  
  // Sections
  orders: string;
  vehicles: string;
  clients: string;
  finance: string;
  
  // Metrics
  totalOrders: string;
  activeOrders: string;
  completedOrders: string;
  pendingOrders: string;
  stockVehicles: string;
  inTransit: string;
  reserved: string;
  sold: string;
  totalClients: string;
  newClients: string;
  activeClients: string;
  vipClients: string;
  monthlyRevenue: string;
  dailyRevenue: string;
  avgOrderValue: string;
  growthRate: string;
  
  // Quick Actions
  quickActions: string;
  newOrder: string;
  newOrderDesc: string;
  addClient: string;
  addClientDesc: string;
  viewReports: string;
  viewReportsDesc: string;
  
  // Activity
  recentActivity: string;
  recentActivityDesc: string;
  
  // Footer
  lastUpdate: string;
  viewAll: string;
}

/**
 * Auth/Login translations
 */
export interface AuthTranslations {
  loginTitle: string;
  loginSubtitle: string;
  usernamePlaceholder: string;
  passwordPlaceholder: string;
  usernameHint: string;
  rememberMe: string;
  loginButton: string;
  loggingIn: string;
  sessionExpired: string;
  fillAllFields: string;
  loginError: string;
  footer: string;
}

/**
 * Colors module translations
 */
export interface ColorsTranslations {
  pageTitle: string;
  pageSubtitle: string;
  addColor: string;
  editColor: string;
  deleteColor: string;
  colorName: string;
  colorCode: string;
  hexValue: string;
  priority: string;
  note: string;
  noColors: string;
}
