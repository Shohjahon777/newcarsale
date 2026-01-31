/**
 * Section Component
 * 
 * A reusable section container with themed header and content area.
 * Supports both light and dark themes with customizable color schemes.
 */

'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/theme';
import type { SectionTheme } from '@/config/theme';
import { sectionThemes } from '@/config/theme';

export interface SectionProps {
  /** Section title displayed in the header */
  title: string;
  /** Lucide icon component to display */
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; style?: React.CSSProperties }>;
  /** Theme key from sectionThemes or a custom theme object */
  theme?: keyof typeof sectionThemes | SectionTheme;
  /** Optional action button in header */
  headerAction?: React.ReactNode;
  /** Content to render inside the section */
  children: React.ReactNode;
  /** Additional className for the section container */
  className?: string;
}

export const Section = memo(function Section({
  title,
  icon: Icon,
  theme = 'primary',
  headerAction,
  children,
  className = '',
}: SectionProps) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  
  // Resolve theme - either from predefined themes or use custom
  const resolvedTheme: SectionTheme = typeof theme === 'string' 
    ? sectionThemes[theme] || sectionThemes.primary
    : theme;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        rounded-2xl overflow-hidden
        ${isDark 
          ? `bg-gradient-to-br ${resolvedTheme.darkBg} backdrop-blur border-2` 
          : `bg-gradient-to-br ${resolvedTheme.background} border-2`
        }
        ${className}
      `}
      style={{ borderColor: isDark ? resolvedTheme.darkBorder : resolvedTheme.border }}
    >
      {/* Header */}
      <div 
        className={`
          px-6 py-4 flex items-center justify-between
          ${isDark ? 'bg-gray-800/40' : 'bg-white/60'}
          backdrop-blur-sm
        `}
      >
        <div className="flex items-center gap-3">
          <div 
            className="p-2.5 rounded-xl"
            style={{
              background: `linear-gradient(135deg, ${resolvedTheme.primary}30, ${resolvedTheme.primary}15)`,
              border: `2px solid ${resolvedTheme.primary}50`
            }}
          >
            <Icon size={22} style={{ color: resolvedTheme.primary }} strokeWidth={2} />
          </div>
          <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h2>
        </div>
        
        {headerAction && (
          <div className="flex items-center">
            {headerAction}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-6">
        {children}
      </div>
    </motion.div>
  );
});

Section.displayName = 'Section';

export default Section;
