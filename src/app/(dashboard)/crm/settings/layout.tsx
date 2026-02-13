"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";
import { Globe, Flag } from "lucide-react";

const SETTINGS_TABS = [
  { href: "/crm/settings/sources",  label: "Источники лидов", icon: Globe },
  { href: "/crm/settings/statuses", label: "Статусы лидов",   icon: Flag },
] as const;

export default function CrmSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDark = useThemeStore((s) => s.mode === "dark");

  return (
    <div className="flex flex-col h-full">
      {/* Settings sub-tabs */}
      <div
        className={cn(
          "flex items-center gap-1 px-4 py-2 border-b shrink-0",
          isDark ? "border-white/[0.04]" : "border-gray-200/40"
        )}
      >
        {SETTINGS_TABS.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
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
                  layoutId="crm-settings-tab"
                  className={cn(
                    "absolute inset-0 rounded-lg",
                    isDark ? "bg-blue-500/[0.08]" : "bg-blue-50/80"
                  )}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <Icon size={12} className="relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
