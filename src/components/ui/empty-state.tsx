/**
 * EmptyState Component
 * 
 * A component to display when there's no data or results.
 */

'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Inbox, Search, FileQuestion } from 'lucide-react';
import { useThemeStore } from '@/stores/theme';

export interface EmptyStateProps {
  /** Variant determines the icon and default message */
  variant?: 'no-data' | 'no-results' | 'error';
  /** Custom title */
  title?: string;
  /** Custom description */
  description?: string;
  /** Custom icon */
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  /** Action button */
  action?: React.ReactNode;
  /** Additional className */
  className?: string;
}

const variantConfig = {
  'no-data': {
    icon: Inbox,
    title: 'Нет данных',
    description: 'Данные для отображения отсутствуют',
  },
  'no-results': {
    icon: Search,
    title: 'Ничего не найдено',
    description: 'По вашему запросу ничего не найдено',
  },
  'error': {
    icon: FileQuestion,
    title: 'Ошибка',
    description: 'Произошла ошибка при загрузке данных',
  },
} as const;

export const EmptyState = memo(function EmptyState({
  variant = 'no-data',
  title,
  description,
  icon: CustomIcon,
  action,
  className = '',
}: EmptyStateProps) {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  
  const config = variantConfig[variant];
  const Icon = CustomIcon || config.icon;
  const displayTitle = title || config.title;
  const displayDescription = description || config.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        flex flex-col items-center justify-center py-12 px-6 text-center
        ${className}
      `}
    >
      <div className={`
        p-4 rounded-full mb-4
        ${isDark ? 'bg-gray-800' : 'bg-gray-100'}
      `}>
        <Icon 
          size={48} 
          className={isDark ? 'text-gray-500' : 'text-gray-400'} 
        />
      </div>
      
      <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
        {displayTitle}
      </h3>
      
      <p className={`text-sm max-w-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        {displayDescription}
      </p>
      
      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </motion.div>
  );
});

EmptyState.displayName = 'EmptyState';

export default EmptyState;
