"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<any>;
  trend?: number;
  color: string;
  isDark: boolean;
  delay?: number;
  suffix?: string;
  description?: string;
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  color, 
  isDark, 
  delay = 0, 
  suffix,
  description 
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        'relative overflow-hidden rounded-2xl p-6',
        'border shadow-sm backdrop-blur-sm',
        isDark
          ? 'bg-gray-900/40 border-gray-800'
          : 'bg-white border-gray-100'
      )}
    >
      {/* Abstract Background Shape */}
      <div 
        className="absolute -right-6 -top-6 w-32 h-32 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ backgroundColor: color }}
      />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex items-start justify-between mb-4">
          <div
            className={cn("p-3 rounded-2xl transition-colors", isDark ? "bg-gray-800" : "bg-gray-50")}
          >
            <Icon size={24} color={color} />
          </div>
          {trend !== undefined && (
            <div className={cn(
              'flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold',
              trend >= 0
                ? 'bg-emerald-500/10 text-emerald-500'
                : 'bg-rose-500/10 text-rose-500'
            )}>
              {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        
        <div>
          <p className={cn(
            'text-sm font-medium mb-1',
            isDark ? 'text-gray-400' : 'text-gray-500'
          )}>
            {title}
          </p>
          <div className="flex items-baseline gap-1">
            <h3 className={cn(
              'text-3xl font-bold tracking-tight',
              isDark ? 'text-white' : 'text-gray-900'
            )}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </h3>
            {suffix && (
              <span className={cn('text-sm font-medium', isDark ? 'text-gray-500' : 'text-gray-400')}>
                {suffix}
              </span>
            )}
          </div>
          {description && (
            <p className={cn('text-xs mt-2', isDark ? 'text-gray-500' : 'text-gray-400')}>
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
