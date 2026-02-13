"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";
import { Plus, Edit3, Trash2, X, Search } from "lucide-react";
import { MOCK_SOURCES } from "@/lib/mock/crm-data";
import type { LeadSource } from "@/types/crm";

export default function LeadSourcesPage() {
  const isDark = useThemeStore((s) => s.mode === "dark");
  const [sources, setSources] = useState<LeadSource[]>(MOCK_SOURCES);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<LeadSource | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formNote, setFormNote] = useState("");

  const filtered = useMemo(() => {
    if (!search) return sources;
    const q = search.toLowerCase();
    return sources.filter(
      (s) =>
        s.name_.toLowerCase().includes(q) ||
        s.note?.toLowerCase().includes(q)
    );
  }, [sources, search]);

  const openAdd = () => {
    setEditing(null);
    setFormName("");
    setFormNote("");
    setShowModal(true);
  };

  const openEdit = (source: LeadSource) => {
    setEditing(source);
    setFormName(source.name_);
    setFormNote(source.note || "");
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formName.trim()) return;
    if (editing) {
      setSources((prev) =>
        prev.map((s) =>
          s.id === editing.id ? { ...s, name_: formName, note: formNote } : s
        )
      );
    } else {
      const newId = Math.max(...sources.map((s) => s.id), 0) + 1;
      setSources((prev) => [
        ...prev,
        { id: newId, name_: formName, note: formNote, state: "A" },
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    setSources((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <h2
          className={cn(
            "text-sm font-semibold flex-1",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Источники лидов
        </h2>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
        >
          <Plus size={13} />
          Добавить
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={14}
          className={cn(
            "absolute left-2.5 top-1/2 -translate-y-1/2",
            isDark ? "text-gray-600" : "text-gray-400"
          )}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск..."
          className={cn(
            "w-full pl-8 pr-3 py-2 rounded-xl text-[11px] outline-none border transition-colors",
            isDark
              ? "bg-white/[0.02] border-white/[0.05] text-gray-300 placeholder-gray-600 focus:border-blue-500/30"
              : "bg-gray-50/40 border-gray-200/50 text-gray-700 placeholder-gray-400 focus:border-blue-400/50"
          )}
        />
      </div>

      {/* Table */}
      <div
        className={cn(
          "rounded-2xl border overflow-hidden",
          isDark
            ? "bg-white/[0.02] border-white/[0.04]"
            : "bg-white/60 border-gray-200/40 shadow-sm"
        )}
      >
        <table className="w-full text-[11px]">
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark ? "border-white/[0.04]" : "border-gray-200/40"
              )}
            >
              <th
                className={cn(
                  "text-left px-4 py-2.5 font-semibold",
                  isDark ? "text-gray-500" : "text-gray-400"
                )}
              >
                Название
              </th>
              <th
                className={cn(
                  "text-left px-4 py-2.5 font-semibold",
                  isDark ? "text-gray-500" : "text-gray-400"
                )}
              >
                Описание
              </th>
              <th className="w-20" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((source) => (
              <tr
                key={source.id}
                className={cn(
                  "border-b transition-colors",
                  isDark
                    ? "border-white/[0.03] hover:bg-white/[0.02]"
                    : "border-gray-100/40 hover:bg-gray-50/60"
                )}
              >
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "font-medium",
                      isDark ? "text-gray-200" : "text-gray-900"
                    )}
                  >
                    {source.name_}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                    {source.note || "—"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 justify-end">
                    <button
                      onClick={() => openEdit(source)}
                      className={cn(
                        "p-1.5 rounded-md transition-colors",
                        isDark
                          ? "text-gray-600 hover:bg-white/[0.04] hover:text-gray-300"
                          : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                      )}
                    >
                      <Edit3 size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(source.id)}
                      className={cn(
                        "p-1.5 rounded-md transition-colors",
                        isDark
                          ? "text-gray-600 hover:bg-red-500/10 hover:text-red-400"
                          : "text-gray-400 hover:bg-red-50 hover:text-red-500"
                      )}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className={cn(
                    "text-center py-12",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  Нет источников
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "w-full max-w-md rounded-2xl border p-5",
                isDark
                  ? "bg-gray-900/95 border-white/[0.08] backdrop-blur-2xl"
                  : "bg-white border-gray-200 shadow-2xl"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className={cn(
                    "text-sm font-semibold",
                    isDark ? "text-white" : "text-gray-900"
                  )}
                >
                  {editing ? "Редактировать источник" : "Новый источник"}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className={cn(
                    "p-1 rounded-lg transition-colors",
                    isDark ? "text-gray-500 hover:bg-white/[0.04]" : "text-gray-400 hover:bg-gray-100"
                  )}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-wider block mb-1",
                      isDark ? "text-gray-500" : "text-gray-400"
                    )}
                  >
                    Название *
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className={cn(
                      "w-full px-3 py-2 rounded-lg text-xs border outline-none transition-colors",
                      isDark
                        ? "bg-white/[0.03] border-white/[0.06] text-gray-200 focus:border-blue-500/40"
                        : "bg-gray-50 border-gray-200 text-gray-900 focus:border-blue-400"
                    )}
                    autoFocus
                  />
                </div>
                <div>
                  <label
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-wider block mb-1",
                      isDark ? "text-gray-500" : "text-gray-400"
                    )}
                  >
                    Описание
                  </label>
                  <textarea
                    value={formNote}
                    onChange={(e) => setFormNote(e.target.value)}
                    rows={3}
                    className={cn(
                      "w-full px-3 py-2 rounded-lg text-xs border outline-none transition-colors resize-none",
                      isDark
                        ? "bg-white/[0.03] border-white/[0.06] text-gray-200 focus:border-blue-500/40"
                        : "bg-gray-50 border-gray-200 text-gray-900 focus:border-blue-400"
                    )}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 mt-5">
                <button
                  onClick={() => setShowModal(false)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors",
                    isDark
                      ? "text-gray-400 hover:bg-white/[0.04]"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Отмена
                </button>
                <button
                  onClick={handleSave}
                  disabled={!formName.trim()}
                  className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-medium hover:bg-blue-700 disabled:opacity-40 transition-colors"
                >
                  Сохранить
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
