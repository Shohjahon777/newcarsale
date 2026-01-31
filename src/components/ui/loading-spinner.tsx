/**
 * LoadingSpinner Component
 * 
 * A reusable loading spinner with multiple sizes and variants.
 */

'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useThemeStore } from '@/stores/theme';

export interface LoadingSpinnerProps {
  /** Size of the spinner */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Whether to display full screen */
  fullScreen?: boolean;
  /** Loading text to display below spinner */
  text?: string;
  /** Additional className */
  className?: string;
}

const sizeMap = {
  sm: 16,
  md: 24,
  lg: 40,
  xl: 64,
} as const;

export const LoadingSpinner = memo(function LoadingSpinner({
  size = 'md',
  fullScreen = false,
  text,
  className = '',
}: LoadingSpinnerProps) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  const iconSize = sizeMap[size];

  const spinner = (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <Loader2 
          size={iconSize} 
          className={isDark ? 'text-purple-400' : 'text-purple-600'} 
        />
      </motion.div>
      {text && (
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className={`
        min-h-screen flex items-center justify-center
        ${isDark ? 'bg-gray-900' : 'bg-gray-50'}
      `}>
        {spinner}
      </div>
    );
  }

  return spinner;
});

LoadingSpinner.displayName = 'LoadingSpinner';

export default LoadingSpinner;
