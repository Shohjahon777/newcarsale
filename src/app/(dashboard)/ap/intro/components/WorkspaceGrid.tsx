"use client";

/**
 * WorkspaceGrid — Bento-style module navigator.
 *
 * - First card spans 2 columns (primary workspace).
 * - Glassmorphism cards with gradient border glow on hover.
 * - Keyboard shortcuts (1-6) to navigate directly.
 * - Derives modules dynamically from auth menus where possible.
 */

import React, { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme';
import { useTabsStore } from '@/stores/tabs';
import { MODULE_REGISTRY, type ModuleDefinition } from '../data/modules';

/* ------------------------------------------------------------------ */
/*  Single Module Card                                                */
/* ------------------------------------------------------------------ */
function ModuleCard({
  mod,
  index,
  isWide,
  isDark,
  onNavigate,
}: {
  mod: ModuleDefinition;
  index: number;
  isWide: boolean;
  isDark: boolean;
  onNavigate: (href: string, title: string) => void;
}) {
  const Icon = mod.icon;
  const shortcutKey = index + 1;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2 + index * 0.07 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onNavigate(mod.href, mod.title)}
      className={cn(
        'group relative text-left overflow-hidden rounded-2xl p-5 transition-all duration-300',
        'border backdrop-blur-xl',
        isWide && 'sm:col-span-2',
        isDark
          ? 'bg-white/[0.04] border-white/[0.08] hover:border-white/[0.18] hover:bg-white/[0.07]'
          : 'bg-white/70 border-gray-200/60 hover:border-gray-300 hover:bg-white/90 shadow-sm hover:shadow-lg',
      )}
    >
      {/* Gradient glow on hover */}
      <div
        className={cn(
          'absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm',
          `bg-gradient-to-br ${mod.gradient}`,
        )}
        style={{ opacity: 0 }}
      />
      <div
        className={cn(
          'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300',
          `bg-gradient-to-br ${mod.gradient}`,
        )}
      />

      {/* Top row: icon + shortcut + arrow */}
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            'p-2.5 rounded-xl',
            isDark ? 'bg-white/[0.06]' : 'bg-gray-50',
          )}
        >
          <Icon
            size={isWide ? 26 : 22}
            className={cn(
              'transition-colors',
              isDark ? 'text-gray-300 group-hover:text-white' : 'text-gray-600 group-hover:text-gray-900',
            )}
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Keyboard shortcut badge */}
          <kbd
            className={cn(
              'text-[10px] font-mono w-5 h-5 flex items-center justify-center rounded',
              isDark
                ? 'bg-white/[0.06] text-gray-500 group-hover:text-gray-300'
                : 'bg-gray-100 text-gray-400 group-hover:text-gray-600',
            )}
          >
            {shortcutKey}
          </kbd>

          {/* Arrow */}
          <ArrowUpRight
            size={16}
            className={cn(
              'opacity-0 group-hover:opacity-100 transition-opacity',
              isDark ? 'text-gray-400' : 'text-gray-500',
            )}
          />
        </div>
      </div>

      {/* Title + description */}
      <h3
        className={cn(
          'font-semibold mb-1 transition-colors',
          isWide ? 'text-lg' : 'text-base',
          isDark ? 'text-white' : 'text-gray-900',
        )}
      >
        {mod.title}
      </h3>
      <p
        className={cn(
          'text-sm mb-4 line-clamp-2',
          isDark ? 'text-gray-500' : 'text-gray-400',
        )}
      >
        {mod.description}
      </p>

      {/* Micro stats */}
      <div className="flex gap-4 mt-auto">
        {mod.stats.map((s) => (
          <div key={s.label}>
            <span
              className={cn(
                'text-xs font-bold',
                isDark ? 'text-gray-300' : 'text-gray-700',
              )}
            >
              {s.value}
            </span>
            <span
              className={cn(
                'text-[10px] ml-1',
                isDark ? 'text-gray-600' : 'text-gray-400',
              )}
            >
              {s.label.toLowerCase()}
            </span>
          </div>
        ))}
      </div>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  WorkspaceGrid                                                     */
/* ------------------------------------------------------------------ */
export function WorkspaceGrid() {
  const isDark = useThemeStore((s) => s.mode) === 'dark';
  const router = useRouter();
  const addTab = useTabsStore((s) => s.addTab);

  const handleNavigate = useCallback(
    (href: string, title: string) => {
      addTab({ id: href, title, path: href });
      router.push(href);
    },
    [router, addTab],
  );

  // Keyboard shortcuts: 1-6 navigate to modules
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      // Ignore if typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      )
        return;

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= MODULE_REGISTRY.length) {
        const mod = MODULE_REGISTRY[num - 1];
        handleNavigate(mod.href, mod.title);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNavigate]);

  return (
    <div className="space-y-3">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2"
      >
        <span
          className={cn(
            'text-xs font-semibold uppercase tracking-wider',
            isDark ? 'text-gray-500' : 'text-gray-400',
          )}
        >
          Рабочее пространство
        </span>
        <span
          className={cn(
            'text-[10px] px-1.5 py-0.5 rounded-full',
            isDark ? 'bg-white/[0.06] text-gray-500' : 'bg-gray-100 text-gray-400',
          )}
        >
          Нажмите цифру для перехода
        </span>
      </motion.div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {MODULE_REGISTRY.map((mod, i) => (
          <ModuleCard
            key={mod.id}
            mod={mod}
            index={i}
            isWide={i === 0}
            isDark={isDark}
            onNavigate={handleNavigate}
          />
        ))}
      </div>
    </div>
  );
}
