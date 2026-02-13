"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { cn } from "@/lib/utils";
import {
  Plus,
  Edit3,
  Trash2,
  X,
  GripVertical,
} from "lucide-react";
import { MOCK_STATUSES } from "@/lib/mock/crm-data";
import type { LeadStatus } from "@/types/crm";

export default function LeadStatusesPage() {
  const isDark = useThemeStore((s) => s.mode === "dark");
  const [statuses, setStatuses] = useState<LeadStatus[]>(MOCK_STATUSES);
  const [editing, setEditing] = useState<LeadStatus | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formNote, setFormNote] = useState("");
  const [formCode, setFormCode] = useState("#3b82f6");
  const [formTextCode, setFormTextCode] = useState("#ffffff");

  // Drag state
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormName("");
    setFormNote("");
    setFormCode("#3b82f6");
    setFormTextCode("#ffffff");
    setShowModal(true);
  };

  const openEdit = (status: LeadStatus) => {
    setEditing(status);
    setFormName(status.name_);
    setFormNote(status.note || "");
    setFormCode(status.code);
    setFormTextCode(status.text_code);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formName.trim()) return;
    if (editing) {
      setStatuses((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? { ...s, name_: formName, note: formNote, code: formCode, text_code: formTextCode }
            : s
        )
      );
    } else {
      const newId = Math.max(...statuses.map((s) => s.id), 0) + 1;
      setStatuses((prev) => [
        ...prev,
        {
          id: newId,
          name_: formName,
          note: formNote,
          code: formCode,
          text_code: formTextCode,
          order_no: prev.length + 1,
        },
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    setStatuses((prev) => prev.filter((s) => s.id !== id));
  };

  // Drag reorder
  const handleDragStart = (idx: number) => setDragIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === idx) return;
    setStatuses((prev) => {
      const items = [...prev];
      const [moved] = items.splice(dragIdx, 1);
      items.splice(idx, 0, moved);
      return items;
    });
    setDragIdx(idx);
  };
  const handleDragEnd = () => setDragIdx(null);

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
          Статусы лидов
        </h2>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
        >
          <Plus size={13} />
          Добавить
        </button>
      </div>

      <p
        className={cn(
          "text-[10px]",
          isDark ? "text-gray-600" : "text-gray-400"
        )}
      >
        Перетаскивайте для изменения порядка
      </p>

      {/* Status list */}
      <div className="space-y-2">
        {statuses.map((status, idx) => (
          <div
            key={status.id}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={handleDragEnd}
            className={cn(
              "flex items-center gap-3 p-3 rounded-xl border transition-all",
              dragIdx === idx && "opacity-50 scale-[0.98]",
              isDark
                ? "bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.03]"
                : "bg-white/60 border-gray-200/40 hover:bg-white/80 shadow-sm"
            )}
          >
            <GripVertical
              size={14}
              className={cn(
                "cursor-grab shrink-0",
                isDark ? "text-gray-700" : "text-gray-300"
              )}
            />

            {/* Color swatch */}
            <div
              className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-[10px] font-bold"
              style={{ backgroundColor: status.code, color: status.text_code }}
            >
              {status.name_.charAt(0)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-xs font-semibold",
                  isDark ? "text-gray-200" : "text-gray-900"
                )}
              >
                {status.name_}
              </p>
              {status.note && (
                <p
                  className={cn(
                    "text-[10px] truncate",
                    isDark ? "text-gray-500" : "text-gray-400"
                  )}
                >
                  {status.note}
                </p>
              )}
            </div>

            {/* Color codes */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1">
                <div
                  className="w-4 h-4 rounded border border-gray-600/20"
                  style={{ backgroundColor: status.code }}
                />
                <span
                  className={cn(
                    "text-[9px] font-mono",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  {status.code}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div
                  className="w-4 h-4 rounded border border-gray-600/20"
                  style={{ backgroundColor: status.text_code }}
                />
                <span
                  className={cn(
                    "text-[9px] font-mono",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  {status.text_code}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                onClick={() => openEdit(status)}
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
                onClick={() => handleDelete(status.id)}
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
          </div>
        ))}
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
                  {editing ? "Редактировать статус" : "Новый статус"}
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

              {/* Preview */}
              <div className="flex justify-center mb-4">
                <div
                  className="px-4 py-2 rounded-lg text-sm font-semibold"
                  style={{ backgroundColor: formCode, color: formTextCode }}
                >
                  {formName || "Предпросмотр"}
                </div>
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
                  <input
                    type="text"
                    value={formNote}
                    onChange={(e) => setFormNote(e.target.value)}
                    className={cn(
                      "w-full px-3 py-2 rounded-lg text-xs border outline-none transition-colors",
                      isDark
                        ? "bg-white/[0.03] border-white/[0.06] text-gray-200 focus:border-blue-500/40"
                        : "bg-gray-50 border-gray-200 text-gray-900 focus:border-blue-400"
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      className={cn(
                        "text-[10px] font-semibold uppercase tracking-wider block mb-1",
                        isDark ? "text-gray-500" : "text-gray-400"
                      )}
                    >
                      Цвет фона
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={formCode}
                        onChange={(e) => setFormCode(e.target.value)}
                        className="w-8 h-8 rounded-lg border-0 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formCode}
                        onChange={(e) => setFormCode(e.target.value)}
                        className={cn(
                          "flex-1 px-2 py-1.5 rounded-lg text-[10px] font-mono border outline-none",
                          isDark
                            ? "bg-white/[0.03] border-white/[0.06] text-gray-300"
                            : "bg-gray-50 border-gray-200 text-gray-700"
                        )}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      className={cn(
                        "text-[10px] font-semibold uppercase tracking-wider block mb-1",
                        isDark ? "text-gray-500" : "text-gray-400"
                      )}
                    >
                      Цвет текста
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={formTextCode}
                        onChange={(e) => setFormTextCode(e.target.value)}
                        className="w-8 h-8 rounded-lg border-0 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formTextCode}
                        onChange={(e) => setFormTextCode(e.target.value)}
                        className={cn(
                          "flex-1 px-2 py-1.5 rounded-lg text-[10px] font-mono border outline-none",
                          isDark
                            ? "bg-white/[0.03] border-white/[0.06] text-gray-300"
                            : "bg-gray-50 border-gray-200 text-gray-700"
                        )}
                      />
                    </div>
                  </div>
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
