/**
 * Shared Design System Tokens
 *
 * Centralised glassmorphism classes, gradient presets, and animation
 * variants so every component speaks the same visual language as the
 * Intro Command-Center page.
 */

// ============================================================================
// Glassmorphism Surface Classes
// ============================================================================

/** Base card / container surface */
export const surface = {
  /** Light-weight — sidebar, toolbar, pagination */
  subtle: {
    light: 'bg-white/60 backdrop-blur-md border-gray-200/60',
    dark: 'bg-white/[0.03] backdrop-blur-md border-white/[0.06]',
  },
  /** Default — cards, grid container, modals */
  card: {
    light: 'bg-white/70 backdrop-blur-xl border-gray-200/60 shadow-sm',
    dark: 'bg-white/[0.04] backdrop-blur-xl border-white/[0.08]',
  },
  /** Elevated — dropdowns, popovers, floating panels */
  elevated: {
    light: 'bg-white/90 backdrop-blur-2xl border-gray-200 shadow-xl',
    dark: 'bg-gray-900/90 backdrop-blur-2xl border-white/[0.1] shadow-xl',
  },
  /** Solid — header, content background (no blur) */
  solid: {
    light: 'bg-white border-gray-200',
    dark: 'bg-[#1e1e2d] border-gray-800',
  },
} as const;

// ============================================================================
// Hover States
// ============================================================================

export const hover = {
  /** Subtle lift + border brightening */
  lift: 'hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200',
  /** Background change only */
  bg: {
    light: 'hover:bg-gray-100/80 transition-colors',
    dark: 'hover:bg-white/[0.06] transition-colors',
  },
  /** Border glow */
  glow: {
    light: 'hover:border-gray-300 hover:shadow-md transition-all duration-300',
    dark: 'hover:border-white/[0.15] hover:shadow-lg transition-all duration-300',
  },
} as const;

// ============================================================================
// Interactive States (buttons, inputs, toolbar items)
// ============================================================================

export const interactive = {
  /** Toolbar icon buttons */
  toolbarBtn: {
    light: 'text-gray-400 hover:text-gray-700 hover:bg-gray-100/80 rounded-lg transition-all',
    dark: 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.06] rounded-lg transition-all',
  },
  /** Active toolbar button */
  toolbarBtnActive: {
    light: 'bg-blue-50 text-blue-600 rounded-lg',
    dark: 'bg-blue-500/10 text-blue-400 rounded-lg',
  },
  /** Text inputs (search, page number, etc.) */
  input: {
    light:
      'bg-white/80 border-gray-200/80 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 rounded-xl transition-all',
    dark:
      'bg-white/[0.04] border-white/[0.08] text-gray-200 placeholder-gray-500 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 rounded-xl transition-all',
  },
  /** Select / dropdown triggers */
  select: {
    light: 'bg-white/80 border-gray-200/80 text-gray-900 rounded-xl',
    dark: 'bg-white/[0.04] border-white/[0.08] text-gray-200 rounded-xl',
  },
} as const;

// ============================================================================
// Text
// ============================================================================

export const text = {
  heading: { light: 'text-gray-900', dark: 'text-white' },
  body: { light: 'text-gray-700', dark: 'text-gray-300' },
  muted: { light: 'text-gray-400', dark: 'text-gray-500' },
  label: { light: 'text-gray-500', dark: 'text-gray-400' },
} as const;

// ============================================================================
// Dividers
// ============================================================================

export const divider = {
  solid: { light: 'border-gray-200', dark: 'border-gray-800' },
  subtle: { light: 'border-gray-200/60', dark: 'border-white/[0.06]' },
  gradient: {
    light: 'bg-gradient-to-r from-transparent via-gray-200 to-transparent h-px',
    dark: 'bg-gradient-to-r from-transparent via-white/[0.06] to-transparent h-px',
  },
} as const;

// ============================================================================
// Badges (counters, status pills)
// ============================================================================

export const badge = {
  default: {
    light: 'bg-gray-100 text-gray-600 ring-1 ring-gray-200',
    dark: 'bg-white/[0.06] text-gray-400 ring-1 ring-white/[0.08]',
  },
  primary: {
    light: 'bg-blue-50 text-blue-600 ring-1 ring-blue-100',
    dark: 'bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20',
  },
  success: {
    light: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100',
    dark: 'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20',
  },
  danger: {
    light: 'bg-rose-50 text-rose-600 ring-1 ring-rose-100',
    dark: 'bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20',
  },
} as const;

// ============================================================================
// Helper — pick light/dark based on boolean
// ============================================================================

type Token<T extends string> = { light: T; dark: T };

export function pick<T extends string>(token: Token<T>, isDark: boolean): T {
  return isDark ? token.dark : token.light;
}
