"use client";

import React, { useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { EnterpriseGrid } from "@/components/ui/grid";
import { cn } from "@/lib/utils";
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Filter,
  X,
  Phone,
  Clock,
  GripVertical,
} from "lucide-react";
import { MOCK_LEADS, MOCK_STATUSES, MOCK_SOURCES } from "@/lib/mock/crm-data";
import { leadListConfig } from "@/config/forms/ap/lead_list";
import type { Lead } from "@/types/crm";
import type { GridSchema } from "@/types";

// ── Helpers ──────────────────────────────────────────────────────

function timeAgo(ts: string | undefined): string {
  if (!ts) return "—";
  const diff = Date.now() - new Date(ts).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}м`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}ч`;
  const days = Math.floor(hours / 24);
  return `${days}д`;
}

type ViewMode = "table" | "kanban";

// ══════════════════════════════════════════════════════════════════
// LEADS PAGE
// ══════════════════════════════════════════════════════════════════

export default function LeadsPage() {
  const isDark = useThemeStore((s) => s.mode === "dark");
  const router = useRouter();

  const [view, setView] = useState<ViewMode>("kanban");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<number[]>([]);
  const [sourceFilter, setSourceFilter] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const openLead = useCallback(
    (id: number) => router.push(`/crm/leads/${id}`),
    [router]
  );

  // Filtered leads (used by kanban; EnterpriseGrid has its own search/filter)
  const filteredLeads = useMemo(() => {
    let result = MOCK_LEADS;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.full_name.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.model_name?.toLowerCase().includes(q)
      );
    }
    if (statusFilter.length > 0) {
      result = result.filter((l) => statusFilter.includes(l.status_id));
    }
    if (sourceFilter.length > 0) {
      result = result.filter((l) => sourceFilter.includes(l.source_id));
    }
    return result;
  }, [search, statusFilter, sourceFilter]);

  // Build grid schema with action handlers
  const gridSchema = useMemo<GridSchema<Lead>>(() => {
    return {
      ...leadListConfig,
      actions: {
        ...leadListConfig.actions,
        add: leadListConfig.actions?.add
          ? { ...leadListConfig.actions.add, onClick: () => openLead(0) }
          : undefined,
        edit: leadListConfig.actions?.edit
          ? {
              ...leadListConfig.actions.edit,
              onClick: (row: Lead) => openLead(row.id),
            }
          : undefined,
      },
      onDblClick: (row: Lead) => openLead(row.id),
    };
  }, [openLead]);

  return (
    <div className="flex flex-col h-full">
      {/* ── Top toolbar (shared between views) ── */}
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 px-4 py-2.5 border-b shrink-0",
          isDark ? "border-white/[0.04]" : "border-gray-200/40"
        )}
      >
        {/* Kanban search (table has its own via EnterpriseGrid toolbar) */}
        {view === "kanban" && (
          <div className="flex items-center flex-1 min-w-[160px] max-w-xs relative">
            <Search
              size={13}
              className={cn(
                "absolute left-2.5",
                isDark ? "text-gray-600" : "text-gray-400"
              )}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Имя, телефон, модель..."
              className={cn(
                "w-full pl-8 pr-3 py-1.5 rounded-lg text-[11px] outline-none border transition-colors",
                isDark
                  ? "bg-white/[0.02] border-white/[0.05] text-gray-300 placeholder-gray-600 focus:border-blue-500/30"
                  : "bg-gray-50/40 border-gray-200/50 text-gray-700 placeholder-gray-400 focus:border-blue-400/50"
              )}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 text-gray-500 hover:text-gray-300"
              >
                <X size={11} />
              </button>
            )}
          </div>
        )}

        {/* Kanban filters toggle */}
        {view === "kanban" && (
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors",
              showFilters
                ? isDark
                  ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                  : "bg-blue-50 border-blue-200 text-blue-700"
                : isDark
                ? "bg-white/[0.02] border-white/[0.05] text-gray-500 hover:text-gray-300"
                : "bg-gray-50/40 border-gray-200/50 text-gray-500 hover:text-gray-700"
            )}
          >
            <Filter size={12} />
            Фильтры
            {(statusFilter.length > 0 || sourceFilter.length > 0) && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            )}
          </button>
        )}

        <div className="flex-1" />

        {/* View mode toggle */}
        <div
          className={cn(
            "flex items-center rounded-lg border p-0.5",
            isDark
              ? "border-white/[0.06] bg-white/[0.02]"
              : "border-gray-200/50 bg-gray-50/40"
          )}
        >
          {(["kanban", "table"] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors",
                view === v
                  ? isDark
                    ? "bg-white/[0.06] text-white"
                    : "bg-white text-gray-900 shadow-sm"
                  : isDark
                  ? "text-gray-500 hover:text-gray-300"
                  : "text-gray-400 hover:text-gray-700"
              )}
            >
              {v === "kanban" ? <LayoutGrid size={12} /> : <List size={12} />}
              {v === "kanban" ? "Канбан" : "Таблица"}
            </button>
          ))}
        </div>

        {/* New lead (kanban only -- table has add in its own toolbar) */}
        {view === "kanban" && (
          <button
            onClick={() => openLead(0)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
          >
            <Plus size={13} />
            Новый лид
          </button>
        )}
      </div>

      {/* ── Kanban filter chips ── */}
      <AnimatePresence>
        {view === "kanban" && showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={cn(
              "border-b px-4 overflow-hidden shrink-0",
              isDark ? "border-white/[0.04]" : "border-gray-200/40"
            )}
          >
            <div className="py-3 flex flex-wrap gap-4">
              {/* Status filter */}
              <div>
                <p
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-wider mb-1.5",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  Статус
                </p>
                <div className="flex flex-wrap gap-1">
                  {MOCK_STATUSES.map((s) => {
                    const active = statusFilter.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() =>
                          setStatusFilter((prev) =>
                            active
                              ? prev.filter((x) => x !== s.id)
                              : [...prev, s.id]
                          )
                        }
                        className={cn(
                          "px-2 py-1 rounded-md text-[10px] font-medium border transition-colors",
                          active
                            ? "border-transparent text-white"
                            : isDark
                            ? "border-white/[0.06] text-gray-500 hover:text-gray-300"
                            : "border-gray-200/60 text-gray-500 hover:text-gray-700"
                        )}
                        style={
                          active
                            ? { backgroundColor: s.code, color: s.text_code }
                            : undefined
                        }
                      >
                        {s.name_}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Source filter */}
              <div>
                <p
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-wider mb-1.5",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  Источник
                </p>
                <div className="flex flex-wrap gap-1">
                  {MOCK_SOURCES.map((s) => {
                    const active = sourceFilter.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() =>
                          setSourceFilter((prev) =>
                            active
                              ? prev.filter((x) => x !== s.id)
                              : [...prev, s.id]
                          )
                        }
                        className={cn(
                          "px-2 py-1 rounded-md text-[10px] font-medium border transition-colors",
                          active
                            ? isDark
                              ? "bg-blue-500/15 border-blue-500/30 text-blue-400"
                              : "bg-blue-50 border-blue-200 text-blue-700"
                            : isDark
                            ? "border-white/[0.06] text-gray-500 hover:text-gray-300"
                            : "border-gray-200/60 text-gray-500 hover:text-gray-700"
                        )}
                      >
                        {s.name_}
                      </button>
                    );
                  })}
                </div>
              </div>

              {(statusFilter.length > 0 || sourceFilter.length > 0) && (
                <button
                  onClick={() => {
                    setStatusFilter([]);
                    setSourceFilter([]);
                  }}
                  className="self-end text-[10px] text-red-400 hover:text-red-300 font-medium"
                >
                  Сбросить
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Content ── */}
      <div className="flex-1 overflow-auto min-h-0">
        {view === "kanban" ? (
          <KanbanView
            leads={filteredLeads}
            isDark={isDark}
            onOpen={openLead}
          />
        ) : (
          <div className="h-full p-3">
            <EnterpriseGrid<Lead>
              schema={gridSchema}
              externalData={MOCK_LEADS}
              externalCount={MOCK_LEADS.length}
              onRowClick={(row) => openLead((row as Lead).id)}
              onRowDoubleClick={(row) => openLead((row as Lead).id)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// KANBAN VIEW
// ══════════════════════════════════════════════════════════════════

function KanbanView({
  leads,
  isDark,
  onOpen,
}: {
  leads: Lead[];
  isDark: boolean;
  onOpen: (id: number) => void;
}) {
  const [dragItem, setDragItem] = useState<number | null>(null);

  const columns = useMemo(() => {
    return MOCK_STATUSES.map((status) => ({
      status,
      leads: leads.filter((l) => l.status_id === status.id),
    }));
  }, [leads]);

  return (
    <div className="flex gap-3 p-4 h-full overflow-x-auto">
      {columns.map(({ status, leads: colLeads }) => (
        <div
          key={status.id}
          className={cn(
            "flex flex-col w-[280px] min-w-[280px] rounded-xl border shrink-0",
            isDark
              ? "bg-white/[0.01] border-white/[0.04]"
              : "bg-gray-50/30 border-gray-200/30"
          )}
        >
          {/* Column header */}
          <div className="flex items-center gap-2 px-3 py-2.5 shrink-0">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: status.code }}
            />
            <span
              className={cn(
                "text-[11px] font-semibold flex-1",
                isDark ? "text-gray-300" : "text-gray-700"
              )}
            >
              {status.name_}
            </span>
            <span
              className={cn(
                "text-[10px] font-bold px-1.5 py-0.5 rounded-md",
                isDark ? "bg-white/[0.04] text-gray-500" : "bg-gray-100 text-gray-500"
              )}
            >
              {colLeads.length}
            </span>
          </div>

          {/* Cards */}
          <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-2 scrollbar-hide">
            {colLeads.map((lead) => (
              <motion.div
                key={lead.id}
                layout
                draggable
                onDragStart={() => setDragItem(lead.id)}
                onDragEnd={() => setDragItem(null)}
                onClick={() => onOpen(lead.id)}
                className={cn(
                  "p-3 rounded-xl border cursor-pointer transition-all group",
                  dragItem === lead.id && "opacity-50 scale-95",
                  isDark
                    ? "bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08]"
                    : "bg-white/70 border-gray-200/40 hover:bg-white hover:border-gray-200/80 shadow-sm"
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p
                      className={cn(
                        "text-[12px] font-semibold leading-tight",
                        isDark ? "text-gray-200" : "text-gray-900"
                      )}
                    >
                      {lead.full_name}
                    </p>
                    <p
                      className={cn(
                        "text-[10px] mt-0.5 flex items-center gap-1",
                        isDark ? "text-gray-500" : "text-gray-400"
                      )}
                    >
                      <Phone size={9} />
                      {lead.phone}
                    </p>
                  </div>
                  <GripVertical
                    size={12}
                    className="opacity-0 group-hover:opacity-30 transition-opacity text-gray-500 cursor-grab"
                  />
                </div>

                {lead.model_name && (
                  <p
                    className={cn(
                      "text-[10px] font-medium mb-2",
                      isDark ? "text-gray-400" : "text-gray-600"
                    )}
                  >
                    {lead.model_name}
                    {lead.color_name && (
                      <span className="inline-flex items-center gap-1 ml-1.5">
                        <span
                          className="w-2 h-2 rounded-full inline-block border border-gray-600/30"
                          style={{ backgroundColor: lead.hex_value }}
                        />
                        {lead.color_name}
                      </span>
                    )}
                  </p>
                )}

                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={cn(
                      "text-[9px] font-medium px-1.5 py-0.5 rounded-md",
                      isDark
                        ? "bg-white/[0.04] text-gray-500"
                        : "bg-gray-100 text-gray-500"
                    )}
                  >
                    {lead.source_name}
                  </span>
                  <span
                    className={cn(
                      "text-[9px] flex items-center gap-0.5",
                      isDark ? "text-gray-600" : "text-gray-400"
                    )}
                  >
                    <Clock size={8} />
                    {timeAgo(lead.created_on)}
                  </span>
                  <div className="flex-1" />
                  <div
                    className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-[8px] text-white font-bold"
                    title={lead.user_name}
                  >
                    {lead.user_name.charAt(0)}
                  </div>
                  {lead.unfinished_task > 0 && (
                    <span
                      className={cn(
                        "text-[9px] font-bold px-1 py-0.5 rounded",
                        isDark
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-amber-50 text-amber-600"
                      )}
                    >
                      {lead.unfinished_task}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}

            {colLeads.length === 0 && (
              <div className="py-8 text-center">
                <p
                  className={cn(
                    "text-[10px]",
                    isDark ? "text-gray-700" : "text-gray-400"
                  )}
                >
                  Пусто
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
