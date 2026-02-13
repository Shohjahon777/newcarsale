/**
 * Theme Configuration
 * 
 * Centralized color system and theme definitions.
 * Based on the blue glassmorphism design system.
 */

// ============================================================================
// Color System
// ============================================================================

export const colors = {
  // Primary Blue Palette
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  
  // Semantic Colors
  primary: '#3b82f6',
  primaryLight: '#60a5fa',
  primaryDark: '#2563eb',
  
  // Status Colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  
  // Neutral Colors
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },
} as const;

// ============================================================================
// Section Theme Definitions
// ============================================================================

export interface SectionTheme {
  primary: string;
  secondary: string;
  background: string;
  border: string;
  darkBg: string;
  darkBorder: string;
}

export const sectionThemes: Record<string, SectionTheme> = {
  primary: {
    primary: '#3b82f6',
    secondary: '#60a5fa',
    background: 'from-blue-500/10 to-blue-600/5',
    border: '#3b82f640',
    darkBg: 'from-blue-900/20 to-blue-950/10',
    darkBorder: '#3b82f630',
  },
  orders: {
    primary: '#3b82f6',
    secondary: '#60a5fa',
    background: 'from-blue-500/10 to-blue-600/5',
    border: '#3b82f640',
    darkBg: 'from-blue-900/20 to-blue-950/10',
    darkBorder: '#3b82f630',
  },
  vehicles: {
    primary: '#3b82f6',
    secondary: '#60a5fa',
    background: 'from-blue-500/10 to-blue-600/5',
    border: '#3b82f640',
    darkBg: 'from-blue-900/20 to-blue-950/10',
    darkBorder: '#3b82f630',
  },
  clients: {
    primary: '#10b981',
    secondary: '#34d399',
    background: 'from-emerald-500/10 to-emerald-600/5',
    border: '#10b98140',
    darkBg: 'from-emerald-900/20 to-emerald-950/10',
    darkBorder: '#10b98130',
  },
  finance: {
    primary: '#f59e0b',
    secondary: '#fbbf24',
    background: 'from-amber-500/10 to-amber-600/5',
    border: '#f59e0b40',
    darkBg: 'from-amber-900/20 to-amber-950/10',
    darkBorder: '#f59e0b30',
  },
  production: {
    primary: '#6366f1',
    secondary: '#818cf8',
    background: 'from-indigo-500/10 to-indigo-600/5',
    border: '#6366f140',
    darkBg: 'from-indigo-900/20 to-indigo-950/10',
    darkBorder: '#6366f130',
  },
  marketing: {
    primary: '#8b5cf6',
    secondary: '#a78bfa',
    background: 'from-violet-500/10 to-violet-600/5',
    border: '#a78bfa40',
    darkBg: 'from-violet-900/20 to-violet-950/10',
    darkBorder: '#a78bfa30',
  },
  warehouse: {
    primary: '#6366f1',
    secondary: '#818cf8',
    background: 'from-indigo-500/10 to-indigo-600/5',
    border: '#6366f140',
    darkBg: 'from-indigo-900/20 to-indigo-950/10',
    darkBorder: '#6366f130',
  },
} as const;

// ============================================================================
// Category Styles for Navigation
// ============================================================================

export const categoryStyles = {
  main: {
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    shadow: 'rgba(59, 130, 246, 0.3)',
    darkColor: '#60a5fa',
    lightBg: 'rgba(59, 130, 246, 0.08)',
    dotColor: '#3b82f6',
  },
  settings: {
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    shadow: 'rgba(99, 102, 241, 0.3)',
    darkColor: '#818cf8',
    lightBg: 'rgba(99, 102, 241, 0.08)',
    dotColor: '#6366f1',
  },
  reports: {
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    shadow: 'rgba(16, 185, 129, 0.3)',
    darkColor: '#34d399',
    lightBg: 'rgba(16, 185, 129, 0.08)',
    dotColor: '#10b981',
  },
  other: {
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
    shadow: 'rgba(59, 130, 246, 0.3)',
    darkColor: '#60a5fa',
    lightBg: 'rgba(59, 130, 246, 0.08)',
    dotColor: '#3b82f6',
  },
} as const;

export type CategoryStyleKey = keyof typeof categoryStyles;
