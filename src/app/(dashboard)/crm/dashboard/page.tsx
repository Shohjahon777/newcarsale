"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";
import {
  Users,
  TrendingUp,
  Clock,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Phone,
  CalendarDays,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Repeat2,
  Trophy,
  Activity,
} from "lucide-react";
import {
  getMockDashboardMetrics,
  getMockFunnel,
  getMockSourceBreakdown,
  getMockPerformers,
  getMockMonthlyTrend,
  getMockRecentActivity,
} from "@/lib/mock/crm-data";

// ── Helpers ──────────────────────────────────────────────────────

function formatNum(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + " млрд";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + " млн";
  if (n >= 1_000) return (n / 1_000).toFixed(0) + " тыс";
  return String(n);
}

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  note: MessageSquare,
  call: Phone,
  visit: CalendarDays,
  testdrive: Activity,
  task: CheckCircle2,
  status_change: Repeat2,
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

// ── Component ────────────────────────────────────────────────────

export default function CrmDashboardPage() {
  const isDark = useThemeStore((s) => s.mode === "dark");

  const metrics = useMemo(() => getMockDashboardMetrics(), []);
  const funnel = useMemo(() => getMockFunnel(), []);
  const sources = useMemo(() => getMockSourceBreakdown(), []);
  const performers = useMemo(() => getMockPerformers(), []);
  const trend = useMemo(() => getMockMonthlyTrend(), []);
  const activity = useMemo(() => getMockRecentActivity(), []);

  const maxTrend = Math.max(...trend.map((t) => t.count), 1);
  const maxFunnel = Math.max(...funnel.map((f) => f.count), 1);

  // KPI cards data
  const kpis = [
    {
      label: "Всего лидов",
      value: metrics.totalLeads,
      icon: Users,
      color: "blue",
      trend: `+${metrics.leadsThisMonth - metrics.leadsLastMonth}`,
      trendUp: metrics.leadsThisMonth >= metrics.leadsLastMonth,
    },
    {
      label: "Конверсия",
      value: `${metrics.conversionRate}%`,
      icon: TrendingUp,
      color: "emerald",
      trend: "+2.3%",
      trendUp: true,
    },
    {
      label: "Ср. отклик",
      value: `${metrics.avgResponseTimeHours}ч`,
      icon: Clock,
      color: "amber",
      trend: "-0.8ч",
      trendUp: true,
    },
    {
      label: "Воронка",
      value: formatNum(metrics.pipelineValue),
      icon: DollarSign,
      color: "violet",
      trend: "+12%",
      trendUp: true,
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; ring: string }> = {
    blue:    { bg: isDark ? "bg-blue-500/10"    : "bg-blue-50",    text: "text-blue-500",    ring: "ring-blue-500/20" },
    emerald: { bg: isDark ? "bg-emerald-500/10" : "bg-emerald-50", text: "text-emerald-500", ring: "ring-emerald-500/20" },
    amber:   { bg: isDark ? "bg-amber-500/10"   : "bg-amber-50",   text: "text-amber-500",   ring: "ring-amber-500/20" },
    violet:  { bg: isDark ? "bg-violet-500/10"  : "bg-violet-50",  text: "text-violet-500",  ring: "ring-violet-500/20" },
  };

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="p-4 lg:p-6 space-y-5 max-w-[1400px] mx-auto"
    >
      {/* ── KPI Ribbon ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((kpi) => {
          const c = colorMap[kpi.color];
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              variants={fadeUp}
              className={cn(
                "p-4 rounded-2xl border transition-colors",
                isDark
                  ? "bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04]"
                  : "bg-white/60 border-gray-200/40 hover:bg-white/80 shadow-sm"
              )}
            >
              <div className="flex items-start justify-between">
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center ring-1",
                    c.bg,
                    c.ring
                  )}
                >
                  <Icon size={17} className={c.text} />
                </div>
                <div
                  className={cn(
                    "flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md",
                    kpi.trendUp
                      ? isDark
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-emerald-50 text-emerald-600"
                      : isDark
                      ? "bg-red-500/10 text-red-400"
                      : "bg-red-50 text-red-600"
                  )}
                >
                  {kpi.trendUp ? (
                    <ArrowUpRight size={10} />
                  ) : (
                    <ArrowDownRight size={10} />
                  )}
                  {kpi.trend}
                </div>
              </div>
              <div className="mt-3">
                <p
                  className={cn(
                    "text-xl font-bold tracking-tight",
                    isDark ? "text-white" : "text-gray-900"
                  )}
                >
                  {kpi.value}
                </p>
                <p
                  className={cn(
                    "text-[10px] font-medium mt-0.5",
                    isDark ? "text-gray-500" : "text-gray-400"
                  )}
                >
                  {kpi.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Lead Funnel (2 cols) */}
        <motion.div
          variants={fadeUp}
          className={cn(
            "lg:col-span-2 rounded-2xl border p-5",
            isDark
              ? "bg-white/[0.02] border-white/[0.04]"
              : "bg-white/60 border-gray-200/40 shadow-sm"
          )}
        >
          <h3
            className={cn(
              "text-xs font-semibold mb-4",
              isDark ? "text-gray-300" : "text-gray-700"
            )}
          >
            Воронка продаж
          </h3>
          <div className="space-y-2.5">
            {funnel.map((step) => (
              <div key={step.status.id} className="flex items-center gap-3">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: step.status.code }}
                />
                <span
                  className={cn(
                    "text-[11px] font-medium w-24 shrink-0 truncate",
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}
                >
                  {step.status.name_}
                </span>
                <div className="flex-1 h-6 rounded-lg overflow-hidden relative">
                  <div
                    className={cn(
                      "absolute inset-0 rounded-lg",
                      isDark ? "bg-white/[0.03]" : "bg-gray-100/60"
                    )}
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.max((step.count / maxFunnel) * 100, 4)}%`,
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    className="h-full rounded-lg relative z-10"
                    style={{
                      backgroundColor: step.status.code,
                      opacity: 0.7,
                    }}
                  />
                </div>
                <span
                  className={cn(
                    "text-xs font-bold w-8 text-right shrink-0",
                    isDark ? "text-gray-300" : "text-gray-700"
                  )}
                >
                  {step.count}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Source Breakdown */}
        <motion.div
          variants={fadeUp}
          className={cn(
            "rounded-2xl border p-5",
            isDark
              ? "bg-white/[0.02] border-white/[0.04]"
              : "bg-white/60 border-gray-200/40 shadow-sm"
          )}
        >
          <h3
            className={cn(
              "text-xs font-semibold mb-4",
              isDark ? "text-gray-300" : "text-gray-700"
            )}
          >
            Источники лидов
          </h3>
          <div className="space-y-3">
            {sources.map((s) => {
              const sourceColors = [
                "#3b82f6",
                "#10b981",
                "#f59e0b",
                "#8b5cf6",
                "#ec4899",
                "#06b6d4",
              ];
              const color = sourceColors[s.source.id - 1] || "#6b7280";
              return (
                <div key={s.source.id} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <span
                    className={cn(
                      "text-[11px] font-medium flex-1 truncate",
                      isDark ? "text-gray-400" : "text-gray-600"
                    )}
                  >
                    {s.source.name_}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-bold",
                      isDark ? "text-gray-300" : "text-gray-700"
                    )}
                  >
                    {s.count}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] w-10 text-right",
                      isDark ? "text-gray-600" : "text-gray-400"
                    )}
                  >
                    {s.percentage}%
                  </span>
                </div>
              );
            })}
          </div>

          {/* Mini donut */}
          <div className="flex justify-center mt-5">
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              {(() => {
                const sourceColors = [
                  "#3b82f6",
                  "#10b981",
                  "#f59e0b",
                  "#8b5cf6",
                  "#ec4899",
                  "#06b6d4",
                ];
                let offset = 0;
                const total = sources.reduce((a, b) => a + b.count, 0) || 1;
                return sources.map((s, i) => {
                  const pct = (s.count / total) * 100;
                  const dashArray = `${pct * 2.51327} ${251.327}`;
                  const el = (
                    <circle
                      key={s.source.id}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={sourceColors[i] || "#6b7280"}
                      strokeWidth="12"
                      strokeDasharray={dashArray}
                      strokeDashoffset={-offset * 2.51327}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  );
                  offset += pct;
                  return el;
                });
              })()}
              <text
                x="50"
                y="48"
                textAnchor="middle"
                className={cn(
                  "text-[16px] font-bold",
                  isDark ? "fill-white" : "fill-gray-900"
                )}
              >
                {sources.reduce((a, b) => a + b.count, 0)}
              </text>
              <text
                x="50"
                y="60"
                textAnchor="middle"
                className={cn(
                  "text-[8px]",
                  isDark ? "fill-gray-500" : "fill-gray-400"
                )}
              >
                лидов
              </text>
            </svg>
          </div>
        </motion.div>
      </div>

      {/* ── Second row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Monthly Trend */}
        <motion.div
          variants={fadeUp}
          className={cn(
            "rounded-2xl border p-5",
            isDark
              ? "bg-white/[0.02] border-white/[0.04]"
              : "bg-white/60 border-gray-200/40 shadow-sm"
          )}
        >
          <h3
            className={cn(
              "text-xs font-semibold mb-4",
              isDark ? "text-gray-300" : "text-gray-700"
            )}
          >
            Тренд по месяцам
          </h3>
          <div className="flex items-end gap-2 h-32">
            {trend.map((t, i) => (
              <div key={t.month} className="flex-1 flex flex-col items-center gap-1">
                <span
                  className={cn(
                    "text-[9px] font-bold",
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}
                >
                  {t.count}
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(t.count / maxTrend) * 100}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "w-full rounded-t-md min-h-[4px]",
                    i === trend.length - 1
                      ? "bg-blue-500"
                      : isDark
                      ? "bg-white/[0.06]"
                      : "bg-gray-200"
                  )}
                />
                <span
                  className={cn(
                    "text-[9px]",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  {t.month_label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Performers */}
        <motion.div
          variants={fadeUp}
          className={cn(
            "rounded-2xl border p-5",
            isDark
              ? "bg-white/[0.02] border-white/[0.04]"
              : "bg-white/60 border-gray-200/40 shadow-sm"
          )}
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={14} className="text-amber-500" />
            <h3
              className={cn(
                "text-xs font-semibold",
                isDark ? "text-gray-300" : "text-gray-700"
              )}
            >
              Лучшие менеджеры
            </h3>
          </div>
          <div className="space-y-3">
            {performers.slice(0, 5).map((p, i) => (
              <div key={p.user_id} className="flex items-center gap-3">
                <span
                  className={cn(
                    "text-[10px] font-bold w-4 text-center",
                    i === 0
                      ? "text-amber-500"
                      : i === 1
                      ? "text-gray-400"
                      : i === 2
                      ? "text-amber-700"
                      : isDark
                      ? "text-gray-600"
                      : "text-gray-400"
                  )}
                >
                  {i + 1}
                </span>
                <div
                  className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold text-white shrink-0",
                    i === 0
                      ? "bg-gradient-to-br from-amber-400 to-amber-600"
                      : "bg-gradient-to-br from-blue-500 to-blue-700"
                  )}
                >
                  {p.user_name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-[11px] font-medium truncate",
                      isDark ? "text-gray-300" : "text-gray-700"
                    )}
                  >
                    {p.user_name}
                  </p>
                  <p
                    className={cn(
                      "text-[9px]",
                      isDark ? "text-gray-600" : "text-gray-400"
                    )}
                  >
                    {p.leads_count} лидов
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={cn(
                      "text-[11px] font-bold",
                      isDark ? "text-emerald-400" : "text-emerald-600"
                    )}
                  >
                    {p.converted}
                  </p>
                  <p
                    className={cn(
                      "text-[9px]",
                      isDark ? "text-gray-600" : "text-gray-400"
                    )}
                  >
                    {p.conversion_rate}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={fadeUp}
          className={cn(
            "rounded-2xl border p-5",
            isDark
              ? "bg-white/[0.02] border-white/[0.04]"
              : "bg-white/60 border-gray-200/40 shadow-sm"
          )}
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity size={14} className="text-blue-500" />
            <h3
              className={cn(
                "text-xs font-semibold",
                isDark ? "text-gray-300" : "text-gray-700"
              )}
            >
              Последние действия
            </h3>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-hide">
            {activity.slice(0, 8).map((a) => {
              const Icon = ACTIVITY_ICONS[a.type] || AlertCircle;
              const timeAgo = getTimeAgo(a.timestamp);
              return (
                <div key={a.id} className="flex items-start gap-2.5">
                  <div
                    className={cn(
                      "w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5",
                      isDark ? "bg-white/[0.04]" : "bg-gray-100/60"
                    )}
                  >
                    <Icon
                      size={12}
                      className={isDark ? "text-gray-500" : "text-gray-400"}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "text-[11px] font-medium leading-tight",
                        isDark ? "text-gray-300" : "text-gray-700"
                      )}
                    >
                      {a.description}
                    </p>
                    <p
                      className={cn(
                        "text-[9px] mt-0.5",
                        isDark ? "text-gray-600" : "text-gray-400"
                      )}
                    >
                      {a.lead_name} &middot; {a.user_name} &middot; {timeAgo}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function getTimeAgo(ts: string): string {
  const diff = Date.now() - new Date(ts).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} мин назад`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}ч назад`;
  const days = Math.floor(hours / 24);
  return `${days}д назад`;
}
