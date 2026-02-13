"use client";

/**
 * AIHubSection — "Coming Soon" showcase of upcoming AI-powered features.
 *
 * Each card is non-interactive with a muted/frosted treatment, gradient
 * accent stripe, pulsing "Скоро" badge, and a lock icon overlay.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme';
import { AI_FEATURES, type AIFeature } from '../data/modules';

/* ------------------------------------------------------------------ */
/*  Single AI Feature Card                                            */
/* ------------------------------------------------------------------ */
function AIFeatureCard({
  feature,
  index,
  isDark,
}: {
  feature: AIFeature;
  index: number;
  isDark: boolean;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.65 + index * 0.07 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl transition-all duration-300',
        'border cursor-default',
        isDark
          ? 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
          : 'bg-white/50 border-gray-200/40 hover:bg-white/70',
      )}
      title="Эта функция находится в разработке"
    >
      {/* Gradient accent stripe at top */}
      <div className={cn('h-1 bg-gradient-to-r', feature.gradient)} />

      <div className="p-5 relative">
        {/* "Coming Soon" badge with pulsing dot */}
        <div
          className={cn(
            'absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-semibold',
            isDark
              ? 'bg-white/[0.06] text-gray-400'
              : 'bg-gray-100 text-gray-500',
          )}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          Скоро
        </div>

        {/* Icon */}
        <div
          className={cn(
            'w-10 h-10 flex items-center justify-center rounded-xl mb-3',
            isDark ? 'bg-white/[0.05]' : 'bg-gray-50',
          )}
        >
          <Icon
            size={20}
            className={cn(
              isDark ? 'text-gray-500' : 'text-gray-400',
              'transition-colors group-hover:text-gray-500 dark:group-hover:text-gray-400',
            )}
          />
        </div>

        {/* Title */}
        <h4
          className={cn(
            'text-sm font-semibold mb-1.5',
            isDark ? 'text-gray-300' : 'text-gray-700',
          )}
        >
          {feature.title}
        </h4>

        {/* Description */}
        <p
          className={cn(
            'text-xs leading-relaxed mb-3 line-clamp-3',
            isDark ? 'text-gray-600' : 'text-gray-400',
          )}
        >
          {feature.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {feature.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                'text-[10px] px-2 py-0.5 rounded-full font-medium',
                isDark
                  ? 'bg-white/[0.04] text-gray-500 ring-1 ring-white/[0.06]'
                  : 'bg-gray-50 text-gray-400 ring-1 ring-gray-100',
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Lock icon overlay (bottom-right) */}
        <Lock
          size={14}
          className={cn(
            'absolute bottom-3 right-3',
            isDark ? 'text-white/[0.08]' : 'text-gray-200',
          )}
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  AIHubSection                                                      */
/* ------------------------------------------------------------------ */
export function AIHubSection() {
  const isDark = useThemeStore((s) => s.mode) === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.55 }}
      className="space-y-4"
    >
      {/* Divider */}
      <div
        className={cn(
          'h-px',
          isDark
            ? 'bg-gradient-to-r from-transparent via-white/[0.06] to-transparent'
            : 'bg-gradient-to-r from-transparent via-gray-200 to-transparent',
        )}
      />

      {/* Section header */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5">
          <Sparkles
            size={16}
            className={cn(
              'animate-pulse',
              isDark ? 'text-amber-400' : 'text-amber-500',
            )}
          />
          <span
            className={cn(
              'text-xs font-semibold uppercase tracking-wider',
              isDark ? 'text-gray-500' : 'text-gray-400',
            )}
          >
            <span className={cn(isDark ? 'text-amber-400' : 'text-amber-600')}>AI</span>
            {' '}Интеллект
          </span>
        </div>
        <span
          className={cn(
            'text-[10px] px-2 py-0.5 rounded-full font-medium',
            isDark
              ? 'bg-amber-500/10 text-amber-400/80'
              : 'bg-amber-50 text-amber-600 ring-1 ring-amber-100',
          )}
        >
          В разработке
        </span>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {AI_FEATURES.map((f, i) => (
          <AIFeatureCard key={f.id} feature={f} index={i} isDark={isDark} />
        ))}
      </div>
    </motion.div>
  );
}
