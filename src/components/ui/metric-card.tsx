/**
 * MetricCard Component
 * 
 * A card component for displaying metrics with optional trend indicators.
 * Supports hover animations and customizable styling.
 */

'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useThemeStore } from '@/stores/theme';

export interface MetricCardProps {
  /** Card title/label */
  title: string;
  /** Main value to display */
  value: string | number;
  /** Optional subtitle or additional info */
  subtitle?: string;
  /** Trend percentage (positive for up, negative for down, 0 or undefined for no trend) */
  trend?: number;
  /** Lucide icon component */
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; style?: React.CSSProperties }>;
  /** Primary color for the icon and accents */
  color: string;
  /** Optional link URL */
  href?: string;
  /** Click handler */
  onClick?: () => void;
  /** Additional className */
  className?: string;
}

export const MetricCard = memo(function MetricCard({
  title,
  value,
  subtitle,
  trend,
  icon: Icon,
  color,
  href,
  onClick,
  className = '',
}: MetricCardProps) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  const content = (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      className={`
        relative p-5 rounded-2xl transition-all duration-300 cursor-pointer
        ${isDark 
          ? 'bg-gray-800/60 backdrop-blur border border-gray-700/50 hover:border-gray-600/50' 
          : 'bg-white border border-gray-200 shadow-md hover:shadow-lg'
        }
        ${className}
      `}
      onClick={onClick}
    >
      {/* Header with icon and trend */}
      <div className="flex items-start justify-between mb-4">
        <div 
          className="p-3 rounded-xl"
          style={{
            background: `${color}20`,
            border: `2px solid ${color}40`
          }}
        >
          <Icon size={24} style={{ color }} strokeWidth={1.5} />
        </div>
        
        {trend !== undefined && trend !== 0 && (
          <div className={`
            px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1
            ${trend > 0 
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
              : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }
          `}>
            {trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      
      {/* Content */}
      <div>
        <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {title}
        </p>
        <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {value}
        </p>
        {subtitle && (
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            {subtitle}
          </p>
        )}
      </div>
      
      {/* Link overlay */}
      {href && <a href={href} className="absolute inset-0 rounded-2xl" />}
    </motion.div>
  );

  return content;
});

MetricCard.displayName = 'MetricCard';

export default MetricCard;
