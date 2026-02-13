"use client";

/**
 * MetricsRibbon — Horizontal strip of animated KPI chips with micro sparklines.
 * All data is mock; each chip has a TODO comment for the real API endpoint.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme';
import { MOCK_METRICS } from '../data/modules';

/* ------------------------------------------------------------------ */
/*  Tiny sparkline — pure SVG, no Recharts overhead                   */
/* ------------------------------------------------------------------ */
function MiniSparkline({
  data,
  color,
  width = 56,
  height = 22,
}: {
  data: number[];
  color: string;
  width?: number;
  height?: number;
}) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Animated counter                                                  */
/* ------------------------------------------------------------------ */
function AnimatedValue({ value, className }: { value: string; className?: string }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={className}
    >
      {value}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricsRibbon                                                     */
/* ------------------------------------------------------------------ */
export function MetricsRibbon() {
  const isDark = useThemeStore((s) => s.mode) === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className="flex gap-3 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1"
    >
      {MOCK_METRICS.map((m, idx) => {
        const isUp = m.trend >= 0;
        const sparkColor = isUp ? '#10b981' : '#f43f5e';

        return (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
            className={cn(
              'flex items-center gap-3 min-w-[200px] px-4 py-3 rounded-2xl shrink-0',
              'border backdrop-blur-md transition-colors',
              isDark
                ? 'bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.07]'
                : 'bg-white/70 border-gray-200/60 hover:bg-white/90 shadow-sm',
            )}
          >
            {/* Value + label */}
            <div className="flex-1 min-w-0">
              <AnimatedValue
                value={m.formattedValue}
                className={cn(
                  'text-lg font-bold tabular-nums block leading-none',
                  isDark ? 'text-white' : 'text-gray-900',
                )}
              />
              <span
                className={cn(
                  'text-[11px] mt-0.5 block truncate',
                  isDark ? 'text-gray-500' : 'text-gray-400',
                )}
              >
                {m.label}
                {m.suffix ? ` (${m.suffix})` : ''}
              </span>
            </div>

            {/* Sparkline + trend */}
            <div className="flex flex-col items-end gap-1 shrink-0">
              <MiniSparkline data={m.sparkline} color={sparkColor} />
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-[10px] font-semibold rounded-full px-1.5 py-0.5',
                  isUp
                    ? 'bg-emerald-500/10 text-emerald-500'
                    : 'bg-rose-500/10 text-rose-500',
                )}
              >
                {isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {Math.abs(m.trend)}%
              </span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
