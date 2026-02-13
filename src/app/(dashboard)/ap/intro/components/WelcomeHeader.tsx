"use client";

/**
 * WelcomeHeader — Greeting bar with user info, date, filial badge,
 * and a decorative command-palette hint.
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Building2, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useThemeStore } from '@/stores/theme';

function getGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'Доброе утро';
  if (h >= 12 && h < 18) return 'Добрый день';
  return 'Добрый вечер';
}

function getFormattedDate(): string {
  return new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());
}

export function WelcomeHeader() {
  const { user, filial } = useAuth();
  const isDark = useThemeStore((s) => s.mode) === 'dark';

  const greeting = useMemo(() => getGreeting(), []);
  const dateStr = useMemo(() => getFormattedDate(), []);
  const firstName = user?.name?.split(' ')[0] ?? '';

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      {/* Left — Greeting */}
      <div className="space-y-1">
        <h1
          className={cn(
            'text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent',
            isDark
              ? 'bg-gradient-to-r from-white via-blue-200 to-purple-200'
              : 'bg-gradient-to-r from-gray-900 via-blue-800 to-purple-700',
          )}
        >
          {greeting}, {firstName}
        </h1>

        <div className="flex items-center gap-3 flex-wrap">
          <span
            className={cn(
              'flex items-center gap-1.5 text-sm',
              isDark ? 'text-gray-400' : 'text-gray-500',
            )}
          >
            <Calendar size={14} className="shrink-0" />
            {dateStr}
          </span>

          {filial && (
            <>
              <span className={cn('hidden sm:block w-1 h-1 rounded-full', isDark ? 'bg-gray-600' : 'bg-gray-300')} />
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-medium px-2.5 py-0.5 rounded-full',
                  isDark
                    ? 'bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/20'
                    : 'bg-blue-50 text-blue-700 ring-1 ring-blue-100',
                )}
              >
                <Building2 size={13} />
                {filial.name}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Right — Command Palette hint */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={cn(
          'hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-colors',
          isDark
            ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400'
            : 'bg-gray-100 hover:bg-gray-200/80 border border-gray-200 text-gray-400',
        )}
      >
        <Search size={16} />
        <span className="text-sm">Быстрый поиск...</span>
        <kbd
          className={cn(
            'ml-4 text-[10px] font-mono px-1.5 py-0.5 rounded',
            isDark ? 'bg-white/10 text-gray-500' : 'bg-white text-gray-400 shadow-sm',
          )}
        >
          Ctrl+K
        </kbd>
      </motion.div>
    </motion.div>
  );
}
