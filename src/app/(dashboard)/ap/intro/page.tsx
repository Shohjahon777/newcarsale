"use client";

/**
 * Intro / Command Center
 *
 * The first page users see after login. Combines:
 * - WelcomeHeader  — greeting, date, filial
 * - MetricsRibbon  — live KPI chips
 * - WorkspaceGrid  — bento module navigator
 * - AIHubSection   — upcoming AI features (Coming Soon)
 * - QuickActionsDock — shortcut action buttons
 *
 * All sections enter with staggered framer-motion animations.
 */

import React from 'react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme';

import { WelcomeHeader } from './components/WelcomeHeader';
import { MetricsRibbon } from './components/MetricsRibbon';
import { WorkspaceGrid } from './components/WorkspaceGrid';
import { AIHubSection } from './components/AIHubSection';
import { QuickActionsDock } from './components/QuickActionsDock';

export default function IntroPage() {
  const isDark = useThemeStore((s) => s.mode) === 'dark';

  return (
    <div
      className={cn(
        'min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300 overflow-y-auto',
        isDark ? 'bg-gray-950' : 'bg-gray-50/80',
      )}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* 1. Greeting */}
        <WelcomeHeader />

        {/* 2. KPI Metrics */}
        <MetricsRibbon />

        {/* 3. Module Bento Grid */}
        <WorkspaceGrid />

        {/* 4. AI Features — Coming Soon */}
        <AIHubSection />

        {/* 5. Quick Actions Dock */}
        <QuickActionsDock />

        {/* Footer */}
        <footer
          className={cn(
            'text-center text-xs pt-4 pb-2',
            isDark ? 'text-gray-700' : 'text-gray-300',
          )}
        >
          UzAuto Hybrid Platform — v2.0
        </footer>
      </div>
    </div>
  );
}
