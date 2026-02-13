"use client";

/**
 * QuickActionsDock — Horizontal bar of common action buttons.
 * Each button links to an actual route in the system.
 */

import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme';
import { useTabsStore } from '@/stores/tabs';
import { QUICK_ACTIONS } from '../data/modules';

const COLOR_MAP: Record<string, { bg: string; bgDark: string; text: string; hover: string }> = {
  emerald: {
    bg: 'bg-emerald-50',
    bgDark: 'bg-emerald-500/10',
    text: 'text-emerald-600',
    hover: 'hover:bg-emerald-100 dark:hover:bg-emerald-500/20',
  },
  blue: {
    bg: 'bg-blue-50',
    bgDark: 'bg-blue-500/10',
    text: 'text-blue-600',
    hover: 'hover:bg-blue-100 dark:hover:bg-blue-500/20',
  },
  violet: {
    bg: 'bg-violet-50',
    bgDark: 'bg-violet-500/10',
    text: 'text-violet-600',
    hover: 'hover:bg-violet-100 dark:hover:bg-violet-500/20',
  },
  amber: {
    bg: 'bg-amber-50',
    bgDark: 'bg-amber-500/10',
    text: 'text-amber-600',
    hover: 'hover:bg-amber-100 dark:hover:bg-amber-500/20',
  },
  gray: {
    bg: 'bg-gray-100',
    bgDark: 'bg-white/[0.06]',
    text: 'text-gray-600',
    hover: 'hover:bg-gray-200 dark:hover:bg-white/[0.1]',
  },
};

export function QuickActionsDock() {
  const isDark = useThemeStore((s) => s.mode) === 'dark';
  const router = useRouter();
  const addTab = useTabsStore((s) => s.addTab);

  const handleClick = useCallback(
    (href: string, label: string) => {
      addTab({ id: href, title: label, path: href });
      router.push(href);
    },
    [router, addTab],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.55 }}
      className="space-y-3"
    >
      {/* Label */}
      <span
        className={cn(
          'text-xs font-semibold uppercase tracking-wider',
          isDark ? 'text-gray-500' : 'text-gray-400',
        )}
      >
        Быстрые действия
      </span>

      {/* Dock bar */}
      <div className="flex flex-wrap gap-2">
        {QUICK_ACTIONS.map((action, idx) => {
          const Icon = action.icon;
          const colors = COLOR_MAP[action.color] ?? COLOR_MAP.gray;

          return (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: 0.6 + idx * 0.05 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleClick(action.href, action.label)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                isDark ? colors.bgDark : colors.bg,
                colors.text,
                colors.hover,
              )}
            >
              <Icon size={16} />
              {action.label}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
