/**
 * QuickActionCard Component
 * 
 * A card component for quick action items with icon and description.
 */

'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/theme';

export interface QuickActionCardProps {
  /** Action title */
  title: string;
  /** Action description */
  description: string;
  /** Lucide icon component */
  icon: React.ComponentType<{ size?: number; className?: string }>;
  /** Click handler */
  onClick?: () => void;
  /** Link URL (alternative to onClick) */
  href?: string;
  /** Whether the action is disabled */
  disabled?: boolean;
  /** Additional className */
  className?: string;
}

export const QuickActionCard = memo(function QuickActionCard({
  title,
  description,
  icon: Icon,
  onClick,
  href,
  disabled = false,
  className = '',
}: QuickActionCardProps) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  const content = (
    <motion.div
      whileHover={!disabled ? { scale: 1.02, y: -2 } : undefined}
      whileTap={!disabled ? { scale: 0.98 } : undefined}
      onClick={handleClick}
      className={`
        p-5 rounded-2xl transition-all duration-300
        ${disabled 
          ? 'opacity-50 cursor-not-allowed' 
          : 'cursor-pointer'
        }
        ${isDark 
          ? 'bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] hover:border-blue-500/20 backdrop-blur-xl' 
          : 'bg-white/70 hover:bg-white/80 border border-gray-200/60 hover:border-blue-200 shadow-sm hover:shadow-md backdrop-blur-xl'
        }
        ${className}
      `}
    >
      <div className="flex items-start gap-4">
        <div className={`
          p-3 rounded-xl flex-shrink-0
          ${isDark ? 'bg-blue-500/15' : 'bg-blue-100/80'}
        `}>
          <Icon size={24} className="text-blue-500" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h3>
          <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );

  if (href && !disabled) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
});

QuickActionCard.displayName = 'QuickActionCard';

export default QuickActionCard;
