"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  title?: string;
  subtitle?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  iconColor?: string;
  isDark?: boolean;
  action?: React.ReactNode;
}

export function DashboardCard({
  children,
  className,
  delay = 0,
  title,
  subtitle,
  icon: Icon,
  iconColor = "text-blue-500",
  isDark,
  action
}: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        'rounded-2xl border shadow-sm overflow-hidden flex flex-col',
        isDark ? 'bg-gray-900/50 border-gray-800 backdrop-blur-xl' : 'bg-white border-gray-200',
        className
      )}
    >
      {(title || Icon) && (
        <div className={cn(
          'px-6 py-4 border-b flex items-center justify-between shrink-0',
          isDark ? 'border-gray-800' : 'border-gray-100'
        )}>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className={cn("p-2 rounded-xl bg-opacity-10", iconColor.replace('text-', 'bg-'))}>
                <Icon size={20} className={iconColor} />
              </div>
            )}
            <div>
              {title && <h2 className={cn('text-lg font-semibold', isDark ? 'text-white' : 'text-gray-900')}>{title}</h2>}
              {subtitle && <p className={cn('text-xs', isDark ? 'text-gray-400' : 'text-gray-500')}>{subtitle}</p>}
            </div>
          </div>
          {action}
        </div>
      )}
      <div className="p-0 flex-1 relative">
        {children}
      </div>
    </motion.div>
  );
}
