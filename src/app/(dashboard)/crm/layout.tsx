"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Users,
  Settings,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/crm/dashboard", label: "Дашборд", icon: BarChart3 },
  { href: "/crm/leads",     label: "Лиды",    icon: Users },
  { href: "/crm/settings",  label: "Настройки", icon: Settings },
] as const;

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDark = useThemeStore((s) => s.mode === "dark");

  const activeIdx = NAV_ITEMS.findIndex(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/")
  );

  return (
    <div className="flex flex-col h-full">
      {/* CRM sub-nav bar */}
      <div
        className={cn(
          "flex items-center gap-1 px-4 py-2 border-b shrink-0 overflow-x-auto scrollbar-hide",
          isDark
            ? "bg-white/[0.01] border-white/[0.04]"
            : "bg-white/40 border-gray-200/40"
        )}
      >
        {/* Breadcrumb prefix */}
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-widest mr-2 shrink-0",
            isDark ? "text-gray-600" : "text-gray-400"
          )}
        >
          CRM
        </span>
        <ChevronRight
          size={12}
          className={cn("shrink-0 mr-1", isDark ? "text-gray-700" : "text-gray-300")}
        />

        {/* Nav pills */}
        <div className="flex items-center gap-1 relative">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors shrink-0",
                  isActive
                    ? isDark
                      ? "text-blue-400"
                      : "text-blue-700"
                    : isDark
                    ? "text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100/60"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="crm-nav-active"
                    className={cn(
                      "absolute inset-0 rounded-lg",
                      isDark ? "bg-blue-500/[0.08]" : "bg-blue-50/80"
                    )}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon size={13} className="relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
