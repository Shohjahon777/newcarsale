/**
 * Customization Store
 * 
 * Comprehensive store for all user interface customizations.
 * Allows users to personalize sidebar, navbar, colors, backgrounds, and more.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ============================================================================
// Types
// ============================================================================

/** Color presets for quick selection */
export type ColorPreset = 
  | 'purple'      // Default
  | 'blue'
  | 'green'
  | 'red'
  | 'orange'
  | 'pink'
  | 'cyan'
  | 'emerald'
  | 'indigo'
  | 'rose'
  | 'amber'
  | 'custom';

/** Sidebar style variants */
export type SidebarStyle = 
  | 'default'     // Standard dark sidebar
  | 'light'       // Light sidebar
  | 'gradient'    // Gradient background
  | 'glass'       // Glassmorphism effect
  | 'minimal';    // Minimal with borders only

/** Navbar style variants */
export type NavbarStyle = 
  | 'default'
  | 'sticky'
  | 'floating'
  | 'glass'
  | 'bordered';

/** Layout density options */
export type LayoutDensity = 'compact' | 'comfortable' | 'spacious';

/** Font size scale */
export type FontScale = 'small' | 'medium' | 'large';

/** Border radius style */
export type BorderRadius = 'none' | 'small' | 'medium' | 'large' | 'full';

/** Background pattern types */
export type BackgroundPattern = 
  | 'none' 
  | 'dots' 
  | 'grid' 
  | 'diagonal' 
  | 'waves'
  | 'gradient';

// ============================================================================
// Color Configurations
// ============================================================================

export interface ColorConfig {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accent: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export const COLOR_PRESETS: Record<Exclude<ColorPreset, 'custom'>, ColorConfig> = {
  purple: {
    primary: '#8b5cf6',
    primaryLight: '#a78bfa',
    primaryDark: '#7c3aed',
    accent: '#c084fc',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  blue: {
    primary: '#3b82f6',
    primaryLight: '#60a5fa',
    primaryDark: '#2563eb',
    accent: '#38bdf8',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9',
  },
  green: {
    primary: '#22c55e',
    primaryLight: '#4ade80',
    primaryDark: '#16a34a',
    accent: '#34d399',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  red: {
    primary: '#ef4444',
    primaryLight: '#f87171',
    primaryDark: '#dc2626',
    accent: '#fb7185',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  orange: {
    primary: '#f97316',
    primaryLight: '#fb923c',
    primaryDark: '#ea580c',
    accent: '#fdba74',
    success: '#22c55e',
    warning: '#fbbf24',
    error: '#ef4444',
    info: '#3b82f6',
  },
  pink: {
    primary: '#ec4899',
    primaryLight: '#f472b6',
    primaryDark: '#db2777',
    accent: '#f9a8d4',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  cyan: {
    primary: '#06b6d4',
    primaryLight: '#22d3ee',
    primaryDark: '#0891b2',
    accent: '#67e8f9',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9',
  },
  emerald: {
    primary: '#10b981',
    primaryLight: '#34d399',
    primaryDark: '#059669',
    accent: '#6ee7b7',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  indigo: {
    primary: '#6366f1',
    primaryLight: '#818cf8',
    primaryDark: '#4f46e5',
    accent: '#a5b4fc',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  rose: {
    primary: '#f43f5e',
    primaryLight: '#fb7185',
    primaryDark: '#e11d48',
    accent: '#fda4af',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  amber: {
    primary: '#f59e0b',
    primaryLight: '#fbbf24',
    primaryDark: '#d97706',
    accent: '#fcd34d',
    success: '#22c55e',
    warning: '#fbbf24',
    error: '#ef4444',
    info: '#3b82f6',
  },
};

// ============================================================================
// Sidebar Style Configurations
// ============================================================================

export interface SidebarConfig {
  background: string;
  backgroundDark: string;
  textColor: string;
  textColorDark: string;
  hoverBg: string;
  hoverBgDark: string;
  activeBg: string;
  activeBgDark: string;
  borderColor: string;
  borderColorDark: string;
  blur?: boolean;
  gradient?: string;
}

export const SIDEBAR_STYLES: Record<SidebarStyle, SidebarConfig> = {
  default: {
    background: '#ffffff',
    backgroundDark: '#1e1e2d',
    textColor: '#374151',
    textColorDark: '#9ca3af',
    hoverBg: '#f3f4f6',
    hoverBgDark: 'rgba(139, 92, 246, 0.1)',
    activeBg: '#f3f4f6',
    activeBgDark: 'rgba(139, 92, 246, 0.15)',
    borderColor: '#e5e7eb',
    borderColorDark: '#2d2d3d',
  },
  light: {
    background: '#fafafa',
    backgroundDark: '#252532',
    textColor: '#374151',
    textColorDark: '#d1d5db',
    hoverBg: '#f3f4f6',
    hoverBgDark: '#2d2d3d',
    activeBg: '#e5e7eb',
    activeBgDark: '#363649',
    borderColor: '#e5e7eb',
    borderColorDark: '#363649',
  },
  gradient: {
    background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
    backgroundDark: 'linear-gradient(180deg, #1e1e2d 0%, #151521 100%)',
    textColor: '#374151',
    textColorDark: '#9ca3af',
    hoverBg: 'rgba(139, 92, 246, 0.1)',
    hoverBgDark: 'rgba(139, 92, 246, 0.15)',
    activeBg: 'rgba(139, 92, 246, 0.15)',
    activeBgDark: 'rgba(139, 92, 246, 0.2)',
    borderColor: '#e5e7eb',
    borderColorDark: 'transparent',
    gradient: 'var(--primary)',
  },
  glass: {
    background: 'rgba(255, 255, 255, 0.8)',
    backgroundDark: 'rgba(30, 30, 45, 0.8)',
    textColor: '#374151',
    textColorDark: '#9ca3af',
    hoverBg: 'rgba(139, 92, 246, 0.1)',
    hoverBgDark: 'rgba(139, 92, 246, 0.15)',
    activeBg: 'rgba(139, 92, 246, 0.15)',
    activeBgDark: 'rgba(139, 92, 246, 0.2)',
    borderColor: 'rgba(0, 0, 0, 0.1)',
    borderColorDark: 'rgba(255, 255, 255, 0.1)',
    blur: true,
  },
  minimal: {
    background: 'transparent',
    backgroundDark: 'transparent',
    textColor: '#374151',
    textColorDark: '#9ca3af',
    hoverBg: '#f3f4f6',
    hoverBgDark: '#2d2d3d',
    activeBg: '#e5e7eb',
    activeBgDark: '#363649',
    borderColor: '#e5e7eb',
    borderColorDark: '#2d2d3d',
  },
};

// ============================================================================
// Background Images
// ============================================================================

export interface BackgroundImage {
  id: string;
  name: string;
  url: string;
  thumbnail: string;
}

export const BACKGROUND_IMAGES: BackgroundImage[] = [
  { id: 'none', name: 'None', url: '', thumbnail: '' },
  { id: 'gradient-purple', name: 'Purple Gradient', url: 'linear-gradient(135deg, #1e1e2d 0%, #2d1b4e 50%, #1e1e2d 100%)', thumbnail: '' },
  { id: 'gradient-blue', name: 'Blue Gradient', url: 'linear-gradient(135deg, #1e1e2d 0%, #1e3a5f 50%, #1e1e2d 100%)', thumbnail: '' },
  { id: 'gradient-emerald', name: 'Emerald Gradient', url: 'linear-gradient(135deg, #1e1e2d 0%, #1e3d35 50%, #1e1e2d 100%)', thumbnail: '' },
  { id: 'mesh-1', name: 'Mesh Pattern', url: '/backgrounds/mesh-1.svg', thumbnail: '' },
  { id: 'abstract-1', name: 'Abstract', url: '/backgrounds/abstract-1.svg', thumbnail: '' },
];

// ============================================================================
// State Interface
// ============================================================================

export interface CustomizationState {
  // Color settings
  colorPreset: ColorPreset;
  customColors: ColorConfig | null;
  
  // Sidebar settings
  sidebarStyle: SidebarStyle;
  sidebarWidth: number;
  sidebarCollapsed: boolean;
  
  // Navbar settings
  navbarStyle: NavbarStyle;
  navbarHeight: number;
  
  // Layout settings
  density: LayoutDensity;
  fontScale: FontScale;
  borderRadius: BorderRadius;
  
  // Background settings
  backgroundImage: string;
  backgroundPattern: BackgroundPattern;
  backgroundOpacity: number;
  
  // Animation settings
  enableAnimations: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast';
  
  // Card settings
  cardStyle: 'flat' | 'elevated' | 'bordered' | 'glass';
  
  // Table settings
  tableStripes: boolean;
  tableHoverEffect: boolean;
  tableBorders: boolean;
  
  // Computed
  colors: ColorConfig;
  
  // Actions
  setColorPreset: (preset: ColorPreset) => void;
  setCustomColors: (colors: ColorConfig) => void;
  setSidebarStyle: (style: SidebarStyle) => void;
  setSidebarWidth: (width: number) => void;
  toggleSidebar: () => void;
  setNavbarStyle: (style: NavbarStyle) => void;
  setDensity: (density: LayoutDensity) => void;
  setFontScale: (scale: FontScale) => void;
  setBorderRadius: (radius: BorderRadius) => void;
  setBackgroundImage: (image: string) => void;
  setBackgroundPattern: (pattern: BackgroundPattern) => void;
  setBackgroundOpacity: (opacity: number) => void;
  setEnableAnimations: (enabled: boolean) => void;
  setAnimationSpeed: (speed: 'slow' | 'normal' | 'fast') => void;
  setCardStyle: (style: 'flat' | 'elevated' | 'bordered' | 'glass') => void;
  setTableStripes: (enabled: boolean) => void;
  setTableHoverEffect: (enabled: boolean) => void;
  setTableBorders: (enabled: boolean) => void;
  resetToDefaults: () => void;
  applyToDOM: () => void;
}

// ============================================================================
// Default State
// ============================================================================

const DEFAULT_STATE = {
  colorPreset: 'purple' as ColorPreset,
  customColors: null,
  sidebarStyle: 'default' as SidebarStyle,
  sidebarWidth: 260,
  sidebarCollapsed: false,
  navbarStyle: 'default' as NavbarStyle,
  navbarHeight: 65,
  density: 'comfortable' as LayoutDensity,
  fontScale: 'medium' as FontScale,
  borderRadius: 'medium' as BorderRadius,
  backgroundImage: '',
  backgroundPattern: 'none' as BackgroundPattern,
  backgroundOpacity: 100,
  enableAnimations: true,
  animationSpeed: 'normal' as 'slow' | 'normal' | 'fast',
  cardStyle: 'elevated' as 'flat' | 'elevated' | 'bordered' | 'glass',
  tableStripes: false,
  tableHoverEffect: true,
  tableBorders: true,
};

// ============================================================================
// Store
// ============================================================================

export const useCustomizationStore = create<CustomizationState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,
      
      // Computed colors
      get colors() {
        const state = get();
        if (state.colorPreset === 'custom' && state.customColors) {
          return state.customColors;
        }
        return COLOR_PRESETS[state.colorPreset as Exclude<ColorPreset, 'custom'>] || COLOR_PRESETS.purple;
      },
      
      // Color actions
      setColorPreset: (preset) => {
        set({ colorPreset: preset });
        get().applyToDOM();
      },
      
      setCustomColors: (colors) => {
        set({ customColors: colors, colorPreset: 'custom' });
        get().applyToDOM();
      },
      
      // Sidebar actions
      setSidebarStyle: (style) => {
        set({ sidebarStyle: style });
        get().applyToDOM();
      },
      
      setSidebarWidth: (width) => {
        set({ sidebarWidth: Math.max(200, Math.min(400, width)) });
        get().applyToDOM();
      },
      
      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
        get().applyToDOM();
      },
      
      // Navbar actions
      setNavbarStyle: (style) => {
        set({ navbarStyle: style });
        get().applyToDOM();
      },
      
      // Layout actions
      setDensity: (density) => {
        set({ density });
        get().applyToDOM();
      },
      
      setFontScale: (scale) => {
        set({ fontScale: scale });
        get().applyToDOM();
      },
      
      setBorderRadius: (radius) => {
        set({ borderRadius: radius });
        get().applyToDOM();
      },
      
      // Background actions
      setBackgroundImage: (image) => {
        set({ backgroundImage: image });
        get().applyToDOM();
      },
      
      setBackgroundPattern: (pattern) => {
        set({ backgroundPattern: pattern });
        get().applyToDOM();
      },
      
      setBackgroundOpacity: (opacity) => {
        set({ backgroundOpacity: Math.max(0, Math.min(100, opacity)) });
        get().applyToDOM();
      },
      
      // Animation actions
      setEnableAnimations: (enabled) => {
        set({ enableAnimations: enabled });
        get().applyToDOM();
      },
      
      setAnimationSpeed: (speed) => {
        set({ animationSpeed: speed });
        get().applyToDOM();
      },
      
      // Card actions
      setCardStyle: (style) => {
        set({ cardStyle: style });
        get().applyToDOM();
      },
      
      // Table actions
      setTableStripes: (enabled) => set({ tableStripes: enabled }),
      setTableHoverEffect: (enabled) => set({ tableHoverEffect: enabled }),
      setTableBorders: (enabled) => set({ tableBorders: enabled }),
      
      // Reset
      resetToDefaults: () => {
        set(DEFAULT_STATE);
        get().applyToDOM();
      },
      
      // Apply to DOM
      applyToDOM: () => {
        if (typeof document === 'undefined') return;
        
        const state = get();
        const root = document.documentElement;
        const colors = state.colorPreset === 'custom' && state.customColors 
          ? state.customColors 
          : COLOR_PRESETS[state.colorPreset as Exclude<ColorPreset, 'custom'>] || COLOR_PRESETS.purple;
        
        // Apply colors
        root.style.setProperty('--primary', colors.primary);
        root.style.setProperty('--primary-light', colors.primaryLight);
        root.style.setProperty('--primary-dark', colors.primaryDark);
        root.style.setProperty('--accent', colors.accent);
        root.style.setProperty('--success', colors.success);
        root.style.setProperty('--warning', colors.warning);
        root.style.setProperty('--error', colors.error);
        root.style.setProperty('--info', colors.info);
        
        // Apply sidebar width
        root.style.setProperty('--sidebar-width', state.sidebarCollapsed ? '80px' : `${state.sidebarWidth}px`);
        root.style.setProperty('--navbar-height', `${state.navbarHeight}px`);
        
        // Apply density
        const densityMap = {
          compact: { spacing: '0.5rem', padding: '0.25rem' },
          comfortable: { spacing: '1rem', padding: '0.5rem' },
          spacious: { spacing: '1.5rem', padding: '0.75rem' },
        };
        const densityValues = densityMap[state.density];
        root.style.setProperty('--spacing-base', densityValues.spacing);
        root.style.setProperty('--padding-base', densityValues.padding);
        
        // Apply font scale
        const fontScaleMap = { small: '14px', medium: '16px', large: '18px' };
        root.style.setProperty('--font-size-base', fontScaleMap[state.fontScale]);
        
        // Apply border radius
        const radiusMap = { none: '0', small: '4px', medium: '8px', large: '12px', full: '9999px' };
        root.style.setProperty('--border-radius', radiusMap[state.borderRadius]);
        
        // Apply animation speed
        const speedMap = { slow: '400ms', normal: '200ms', fast: '100ms' };
        root.style.setProperty('--animation-duration', speedMap[state.animationSpeed]);
        
        // Apply animations toggle
        if (!state.enableAnimations) {
          root.classList.add('reduce-motion');
        } else {
          root.classList.remove('reduce-motion');
        }
        
        // Apply background
        if (state.backgroundImage) {
          if (state.backgroundImage.startsWith('linear-gradient') || state.backgroundImage.startsWith('radial-gradient')) {
            root.style.setProperty('--app-background', state.backgroundImage);
          } else {
            root.style.setProperty('--app-background', `url(${state.backgroundImage})`);
          }
          root.style.setProperty('--app-background-opacity', `${state.backgroundOpacity / 100}`);
        } else {
          root.style.removeProperty('--app-background');
          root.style.removeProperty('--app-background-opacity');
        }
      },
    }),
    {
      name: 'customization-store',
      partialize: (state) => ({
        colorPreset: state.colorPreset,
        customColors: state.customColors,
        sidebarStyle: state.sidebarStyle,
        sidebarWidth: state.sidebarWidth,
        sidebarCollapsed: state.sidebarCollapsed,
        navbarStyle: state.navbarStyle,
        navbarHeight: state.navbarHeight,
        density: state.density,
        fontScale: state.fontScale,
        borderRadius: state.borderRadius,
        backgroundImage: state.backgroundImage,
        backgroundPattern: state.backgroundPattern,
        backgroundOpacity: state.backgroundOpacity,
        enableAnimations: state.enableAnimations,
        animationSpeed: state.animationSpeed,
        cardStyle: state.cardStyle,
        tableStripes: state.tableStripes,
        tableHoverEffect: state.tableHoverEffect,
        tableBorders: state.tableBorders,
      }),
      onRehydrateStorage: () => (state) => {
        // Apply stored settings to DOM on load
        state?.applyToDOM();
      },
    }
  )
);

// ============================================================================
// Hook for getting computed colors
// ============================================================================

export function useColors(): ColorConfig {
  const { colorPreset, customColors } = useCustomizationStore();
  
  if (colorPreset === 'custom' && customColors) {
    return customColors;
  }
  
  return COLOR_PRESETS[colorPreset as Exclude<ColorPreset, 'custom'>] || COLOR_PRESETS.purple;
}

// ============================================================================
// Hook for getting sidebar config
// ============================================================================

export function useSidebarConfig(): SidebarConfig {
  const { sidebarStyle } = useCustomizationStore();
  return SIDEBAR_STYLES[sidebarStyle];
}
