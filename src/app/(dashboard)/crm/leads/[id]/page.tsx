"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Phone,
  User as UserIcon,
  Car,
  MapPin,
  DollarSign,
  MessageSquare,
  Calendar,
  TestTube,
  ListChecks,
  Plus,
  ChevronDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  Edit3,
  Trash2,
} from "lucide-react";
import {
  MOCK_LEADS,
  MOCK_STATUSES,
  MOCK_SOURCES,
  getMockNotes,
  getMockCalls,
  getMockVisits,
  getMockTestDrives,
  getMockTasks,
} from "@/lib/mock/crm-data";

// ── Helpers ──────────────────────────────────────────────────────

function formatDateTime(ts: string): string {
  return new Date(ts).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPrice(n: number | undefined): string {
  if (!n) return "—";
  return new Intl.NumberFormat("ru-RU").format(n) + " сум";
}

type ActivityTab = "notes" | "calls" | "visits" | "testdrives" | "tasks";

const TABS: { id: ActivityTab; label: string; icon: React.ElementType }[] = [
  { id: "notes",      label: "Заметки",     icon: MessageSquare },
  { id: "calls",      label: "Звонки",      icon: PhoneCall },
  { id: "visits",     label: "Визиты",      icon: Calendar },
  { id: "testdrives", label: "Тест-драйвы", icon: TestTube },
  { id: "tasks",      label: "Задачи",      icon: ListChecks },
];

// ══════════════════════════════════════════════════════════════════
// LEAD DETAIL PAGE
// ══════════════════════════════════════════════════════════════════

export default function LeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const isDark = useThemeStore((s) => s.mode === "dark");
  const leadId = Number(params.id);

  const lead = useMemo(
    () => MOCK_LEADS.find((l) => l.id === leadId),
    [leadId]
  );
  const isNew = leadId === 0;

  const [activeTab, setActiveTab] = useState<ActivityTab>("notes");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Activity data
  const notes = useMemo(() => (lead ? getMockNotes(lead.id) : []), [lead]);
  const calls = useMemo(() => (lead ? getMockCalls(lead.id) : []), [lead]);
  const visits = useMemo(() => (lead ? getMockVisits(lead.id) : []), [lead]);
  const testdrives = useMemo(() => (lead ? getMockTestDrives(lead.id) : []), [lead]);
  const tasks = useMemo(() => (lead ? getMockTasks(lead.id) : []), [lead]);

  const tabCounts: Record<ActivityTab, number> = {
    notes: notes.length,
    calls: calls.length,
    visits: visits.length,
    testdrives: testdrives.length,
    tasks: tasks.length,
  };

  if (!lead && !isNew) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className={isDark ? "text-gray-500" : "text-gray-400"}>
          Лид не найден
        </p>
      </div>
    );
  }

  const status = lead
    ? MOCK_STATUSES.find((s) => s.id === lead.status_id)
    : MOCK_STATUSES[0];

  return (
    <div className="flex flex-col h-full">
      {/* ── Header ── */}
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-3 border-b shrink-0",
          isDark ? "border-white/[0.04]" : "border-gray-200/40"
        )}
      >
        <button
          onClick={() => router.push("/crm/leads")}
          className={cn(
            "p-1.5 rounded-lg transition-colors",
            isDark
              ? "text-gray-500 hover:bg-white/[0.04] hover:text-gray-300"
              : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          )}
        >
          <ArrowLeft size={16} />
        </button>

        <div className="flex-1 min-w-0">
          <h1
            className={cn(
              "text-sm font-semibold truncate",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {isNew ? "Новый лид" : lead!.full_name}
          </h1>
          {!isNew && (
            <p
              className={cn(
                "text-[10px]",
                isDark ? "text-gray-500" : "text-gray-400"
              )}
            >
              #{lead!.id} &middot; Создан {formatDateTime(lead!.created_on)}
            </p>
          )}
        </div>

        {/* Status badge */}
        {status && !isNew && (
          <div className="relative">
            <button
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors"
              style={{
                backgroundColor: status.code + "20",
                color: status.code,
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: status.code }}
              />
              {status.name_}
              <ChevronDown size={11} />
            </button>

            <AnimatePresence>
              {showStatusDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowStatusDropdown(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    className={cn(
                      "absolute right-0 mt-1 w-48 z-50 rounded-xl border shadow-xl overflow-hidden backdrop-blur-2xl",
                      isDark
                        ? "bg-gray-900/95 border-white/[0.08]"
                        : "bg-white/95 border-gray-200/80"
                    )}
                  >
                    {MOCK_STATUSES.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setShowStatusDropdown(false)}
                        className={cn(
                          "w-full flex items-center gap-2 px-3 py-2 text-[11px] font-medium transition-colors",
                          s.id === status.id
                            ? "bg-white/[0.04]"
                            : isDark
                            ? "hover:bg-white/[0.03]"
                            : "hover:bg-gray-50"
                        )}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: s.code }}
                        />
                        <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                          {s.name_}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* ── Content: 2-column layout ── */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 p-4 max-w-[1400px] mx-auto">
          {/* LEFT: Lead Info Card (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Client Info */}
            <Card isDark={isDark} title="Клиент" icon={UserIcon}>
              <Field label="ФИО" value={lead?.full_name || ""} isDark={isDark} />
              <Field label="Телефон" value={lead?.phone || ""} isDark={isDark} icon={Phone} />
              <Field
                label="Тип"
                value={lead?.client_kind === "L" ? "Юр. лицо" : "Физ. лицо"}
                isDark={isDark}
              />
              <Field label="Источник" value={lead?.source_name || ""} isDark={isDark} />
              <Field label="Дилер" value={lead?.dealer_name || ""} isDark={isDark} icon={MapPin} />
              <Field label="Менеджер" value={lead?.user_name || ""} isDark={isDark} />
            </Card>

            {/* Vehicle */}
            <Card isDark={isDark} title="Автомобиль" icon={Car}>
              <Field label="Модель" value={lead?.model_name || "—"} isDark={isDark} />
              <Field label="Комплектация" value={lead?.modification_name || "—"} isDark={isDark} />
              <div className="flex items-center gap-2">
                <Field label="Цвет" value={lead?.color_name || "—"} isDark={isDark} />
                {lead?.hex_value && (
                  <span
                    className="w-4 h-4 rounded border border-gray-600/30 shrink-0 mt-3"
                    style={{ backgroundColor: lead.hex_value }}
                  />
                )}
              </div>
            </Card>

            {/* Price */}
            <Card isDark={isDark} title="Стоимость" icon={DollarSign}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className={cn("text-[10px]", isDark ? "text-gray-600" : "text-gray-400")}>
                    Цена авто
                  </p>
                  <p className={cn("text-sm font-semibold", isDark ? "text-gray-200" : "text-gray-900")}>
                    {formatPrice(lead?.price)}
                  </p>
                </div>
                <div>
                  <p className={cn("text-[10px]", isDark ? "text-gray-600" : "text-gray-400")}>
                    Доп. опции
                  </p>
                  <p className={cn("text-sm font-semibold", isDark ? "text-gray-200" : "text-gray-900")}>
                    {formatPrice(lead?.addoption_sum)}
                  </p>
                </div>
              </div>
              <div
                className={cn(
                  "mt-3 pt-3 border-t flex items-center justify-between",
                  isDark ? "border-white/[0.04]" : "border-gray-200/40"
                )}
              >
                <p className={cn("text-[10px] font-semibold uppercase tracking-wider", isDark ? "text-gray-500" : "text-gray-400")}>
                  Итого
                </p>
                <p className={cn("text-lg font-bold", isDark ? "text-white" : "text-gray-900")}>
                  {formatPrice(lead?.price_total)}
                </p>
              </div>
            </Card>
          </div>

          {/* RIGHT: Activity Tabs (3 cols) */}
          <div className="lg:col-span-3">
            <div
              className={cn(
                "rounded-2xl border overflow-hidden",
                isDark
                  ? "bg-white/[0.02] border-white/[0.04]"
                  : "bg-white/60 border-gray-200/40 shadow-sm"
              )}
            >
              {/* Tab bar */}
              <div
                className={cn(
                  "flex items-center gap-0.5 px-3 py-2 border-b overflow-x-auto scrollbar-hide",
                  isDark ? "border-white/[0.04]" : "border-gray-200/40"
                )}
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors shrink-0",
                        isActive
                          ? isDark
                            ? "text-blue-400"
                            : "text-blue-700"
                          : isDark
                          ? "text-gray-500 hover:text-gray-300"
                          : "text-gray-400 hover:text-gray-700"
                      )}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="lead-tab"
                          className={cn(
                            "absolute inset-0 rounded-lg",
                            isDark ? "bg-blue-500/[0.08]" : "bg-blue-50/80"
                          )}
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}
                      <Icon size={12} className="relative z-10" />
                      <span className="relative z-10">{tab.label}</span>
                      {tabCounts[tab.id] > 0 && (
                        <span
                          className={cn(
                            "relative z-10 text-[9px] px-1 rounded",
                            isDark ? "bg-white/[0.04] text-gray-500" : "bg-gray-100 text-gray-400"
                          )}
                        >
                          {tabCounts[tab.id]}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab content */}
              <div className="p-4 min-h-[300px]">
                {/* Add button */}
                <div className="flex justify-end mb-3">
                  <button
                    className={cn(
                      "flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors",
                      isDark
                        ? "bg-blue-500/10 text-blue-400 hover:bg-blue-500/15"
                        : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                    )}
                  >
                    <Plus size={11} />
                    Добавить
                  </button>
                </div>

                {activeTab === "notes" && (
                  <TimelineList
                    items={notes}
                    isDark={isDark}
                    renderItem={(item) => (
                      <>
                        <p className={cn("text-[11px]", isDark ? "text-gray-300" : "text-gray-700")}>
                          {item.note}
                        </p>
                        <p className={cn("text-[9px] mt-1", isDark ? "text-gray-600" : "text-gray-400")}>
                          {item.user_name} &middot; {formatDateTime(item.wtime)}
                        </p>
                      </>
                    )}
                  />
                )}

                {activeTab === "calls" && (
                  <TimelineList
                    items={calls}
                    isDark={isDark}
                    renderItem={(item) => (
                      <>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={cn(
                              "text-[9px] font-medium px-1.5 py-0.5 rounded",
                              item.note2 === "Входящий"
                                ? isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"
                                : isDark ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-600"
                            )}
                          >
                            {item.note2 || "Звонок"}
                          </span>
                          {item.note4 && (
                            <span className={cn("text-[9px]", isDark ? "text-gray-600" : "text-gray-400")}>
                              <Clock size={8} className="inline mr-0.5" />
                              {item.note4}
                            </span>
                          )}
                        </div>
                        <p className={cn("text-[11px]", isDark ? "text-gray-300" : "text-gray-700")}>
                          {item.note}
                        </p>
                        <p className={cn("text-[9px] mt-1", isDark ? "text-gray-600" : "text-gray-400")}>
                          {formatDateTime(item.wtime)}
                        </p>
                      </>
                    )}
                  />
                )}

                {activeTab === "visits" && (
                  <TimelineList
                    items={visits}
                    isDark={isDark}
                    renderItem={(item) => (
                      <>
                        <p className={cn("text-[11px]", isDark ? "text-gray-300" : "text-gray-700")}>
                          {item.note}
                        </p>
                        <p className={cn("text-[9px] mt-1", isDark ? "text-gray-600" : "text-gray-400")}>
                          {item.user_name} &middot; {item.meeting_hour && `${item.meeting_hour} `}
                          {formatDateTime(item.wtime)}
                        </p>
                      </>
                    )}
                  />
                )}

                {activeTab === "testdrives" && (
                  <TimelineList
                    items={testdrives}
                    isDark={isDark}
                    renderItem={(item) => (
                      <>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={cn(
                              "text-[9px] font-medium px-1.5 py-0.5 rounded",
                              item.drive === "Y"
                                ? isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"
                                : isDark ? "bg-red-500/10 text-red-400" : "bg-red-50 text-red-600"
                            )}
                          >
                            {item.drive === "Y" ? "Состоялся" : "Не состоялся"}
                          </span>
                        </div>
                        <p className={cn("text-[11px]", isDark ? "text-gray-300" : "text-gray-700")}>
                          {item.note}
                        </p>
                        <p className={cn("text-[9px] mt-1", isDark ? "text-gray-600" : "text-gray-400")}>
                          {item.user_name} &middot; {item.tdate}
                        </p>
                      </>
                    )}
                  />
                )}

                {activeTab === "tasks" && (
                  <TasksList tasks={tasks} isDark={isDark} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Shared Components ────────────────────────────────────────────

function Card({
  children,
  isDark,
  title,
  icon: Icon,
}: {
  children: React.ReactNode;
  isDark: boolean;
  title: string;
  icon: React.ElementType;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        isDark
          ? "bg-white/[0.02] border-white/[0.04]"
          : "bg-white/60 border-gray-200/40 shadow-sm"
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <div
          className={cn(
            "w-6 h-6 rounded-lg flex items-center justify-center",
            isDark ? "bg-white/[0.04]" : "bg-gray-100/60"
          )}
        >
          <Icon size={12} className={isDark ? "text-gray-500" : "text-gray-400"} />
        </div>
        <h3
          className={cn(
            "text-[11px] font-semibold",
            isDark ? "text-gray-300" : "text-gray-700"
          )}
        >
          {title}
        </h3>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  isDark,
  icon: Icon,
}: {
  label: string;
  value: string;
  isDark: boolean;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex items-center gap-2">
      <p
        className={cn(
          "text-[10px] w-24 shrink-0",
          isDark ? "text-gray-600" : "text-gray-400"
        )}
      >
        {label}
      </p>
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        {Icon && (
          <Icon size={11} className={isDark ? "text-gray-600" : "text-gray-400"} />
        )}
        <p
          className={cn(
            "text-[11px] font-medium truncate",
            isDark ? "text-gray-200" : "text-gray-800"
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function TimelineList<T extends { id: number }>({
  items,
  isDark,
  renderItem,
}: {
  items: T[];
  isDark: boolean;
  renderItem: (item: T) => React.ReactNode;
}) {
  if (items.length === 0) {
    return (
      <p className={cn("text-center text-[11px] py-8", isDark ? "text-gray-600" : "text-gray-400")}>
        Нет записей
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={cn(
            "p-3 rounded-xl border transition-colors",
            isDark
              ? "bg-white/[0.01] border-white/[0.03] hover:bg-white/[0.03]"
              : "bg-gray-50/30 border-gray-100/40 hover:bg-gray-50/60"
          )}
        >
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
}

function TasksList({
  tasks,
  isDark,
}: {
  tasks: ReturnType<typeof getMockTasks>;
  isDark: boolean;
}) {
  if (tasks.length === 0) {
    return (
      <p className={cn("text-center text-[11px] py-8", isDark ? "text-gray-600" : "text-gray-400")}>
        Нет задач
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => {
        const isActive = task.status_task === "A";
        const isOverdue = new Date(task.enddate) < new Date() && isActive;
        return (
          <div
            key={task.id}
            className={cn(
              "flex items-start gap-3 p-3 rounded-xl border transition-colors",
              isDark
                ? "bg-white/[0.01] border-white/[0.03]"
                : "bg-gray-50/30 border-gray-100/40"
            )}
          >
            <button
              className={cn(
                "shrink-0 mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors",
                isActive
                  ? isOverdue
                    ? "border-red-500/50 text-red-500"
                    : isDark
                    ? "border-blue-500/30 hover:bg-blue-500/10"
                    : "border-blue-300 hover:bg-blue-50"
                  : isDark
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : "border-emerald-300 bg-emerald-50 text-emerald-600"
              )}
            >
              {!isActive && <CheckCircle2 size={12} />}
            </button>
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-[11px] font-medium",
                  !isActive && "line-through opacity-50",
                  isDark ? "text-gray-300" : "text-gray-700"
                )}
              >
                {task.note}
              </p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span
                  className={cn(
                    "text-[9px] flex items-center gap-0.5",
                    isOverdue
                      ? "text-red-400"
                      : isDark
                      ? "text-gray-600"
                      : "text-gray-400"
                  )}
                >
                  <Clock size={8} />
                  {formatDateTime(task.enddate)}
                </span>
                <span className={cn("text-[9px]", isDark ? "text-gray-600" : "text-gray-400")}>
                  {task.user_name}
                </span>
              </div>
            </div>
            {isOverdue && (
              <AlertCircle
                size={14}
                className="text-red-400 shrink-0 mt-0.5"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
