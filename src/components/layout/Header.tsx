"use client";

import React, { useState, useCallback, useMemo, useRef, useEffect, memo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Pin,
  PinOff,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  User as UserIcon,
  Settings,
  LogOut,
  Sun,
  Moon,
  Palette,
  Check,
  MoreHorizontal,
  Layers,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTabsStore, type Tab } from "@/stores/tabs";
import { useThemeStore } from "@/stores/theme";
import { useLanguageStore } from "@/stores/language";
import { cn } from "@/lib/utils";
import { CustomizationPanel } from "./CustomizationPanel";

// ═══════════════════════════════════════════════════════════════════
// LANGUAGE CONFIG
// ═══════════════════════════════════════════════════════════════════

const LANGUAGES = [
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "uz", name: "O'zbekcha", flag: "🇺🇿" },
  { code: "en", name: "English", flag: "🇺🇸" },
] as const;

// ═══════════════════════════════════════════════════════════════════
// TAB PILL (desktop)
// ═══════════════════════════════════════════════════════════════════

const TabPill = memo(
  ({
    tab,
    isActive,
    onClose,
    onPin,
    onSelect,
    isDark,
  }: {
    tab: Tab;
    isActive: boolean;
    onClose: (e: React.MouseEvent) => void;
    onPin: (e: React.MouseEvent) => void;
    onSelect: () => void;
    isDark: boolean;
  }) => (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      onClick={onSelect}
      className={cn(
        "group relative flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-lg cursor-pointer transition-all duration-150 shrink-0",
        isActive
          ? isDark
            ? "bg-blue-500/[0.12] text-blue-400 shadow-sm shadow-blue-500/10"
            : "bg-blue-50 text-blue-700 shadow-sm shadow-blue-200/40"
          : isDark
          ? "text-gray-500 hover:bg-white/[0.04] hover:text-gray-300"
          : "text-gray-500 hover:bg-gray-100/60 hover:text-gray-700"
      )}
    >
      {tab.pinned && (
        <Pin size={10} className="shrink-0 opacity-50" />
      )}
      <span className="text-[11px] font-medium whitespace-nowrap max-w-[120px] truncate">
        {tab.title}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-0.5 ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={onPin}
          className={cn(
            "p-0.5 rounded transition-colors",
            isDark ? "hover:bg-white/[0.08]" : "hover:bg-gray-200/80",
            tab.pinned && "opacity-100 text-blue-500"
          )}
        >
          {tab.pinned ? <PinOff size={10} /> : <Pin size={10} />}
        </button>
        {!tab.pinned && (
          <button
            onClick={onClose}
            className={cn(
              "p-0.5 rounded transition-colors",
              isDark
                ? "hover:bg-red-500/20 hover:text-red-400"
                : "hover:bg-red-50 hover:text-red-500"
            )}
          >
            <X size={10} />
          </button>
        )}
      </div>
    </motion.button>
  )
);
TabPill.displayName = "TabPill";

// ═══════════════════════════════════════════════════════════════════
// MOBILE TAB SHEET
// ═══════════════════════════════════════════════════════════════════

const MobileTabSheet = memo(
  ({
    tabs,
    activePath,
    isDark,
    onSelect,
    onClose,
    onPin,
    onCloseSheet,
  }: {
    tabs: Tab[];
    activePath: string;
    isDark: boolean;
    onSelect: (path: string) => void;
    onClose: (id: string) => void;
    onPin: (id: string) => void;
    onCloseSheet: () => void;
  }) => (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
        onClick={onCloseSheet}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 350, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "absolute bottom-0 left-0 right-0 max-h-[70vh] rounded-t-2xl border-t overflow-hidden",
            isDark
              ? "bg-gray-900/95 border-white/[0.08] backdrop-blur-2xl"
              : "bg-white/95 border-gray-200 backdrop-blur-2xl"
          )}
        >
          {/* Handle */}
          <div className="flex justify-center py-2">
            <div
              className={cn(
                "w-10 h-1 rounded-full",
                isDark ? "bg-white/10" : "bg-gray-300"
              )}
            />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-4 pb-3">
            <span
              className={cn(
                "text-sm font-semibold",
                isDark ? "text-white" : "text-gray-900"
              )}
            >
              Открытые вкладки ({tabs.length})
            </span>
            <button
              onClick={() => {
                useTabsStore.getState().closeAll();
                onCloseSheet();
              }}
              className="text-[11px] font-medium text-red-400 hover:text-red-300 transition-colors"
            >
              Закрыть все
            </button>
          </div>

          {/* Tab list */}
          <div className="px-3 pb-4 space-y-1 overflow-y-auto max-h-[calc(70vh-80px)]">
            {tabs.map((tab) => {
              const isActive = activePath === tab.path;
              return (
                <div
                  key={tab.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl transition-colors",
                    isActive
                      ? isDark
                        ? "bg-blue-500/[0.1] text-blue-400"
                        : "bg-blue-50 text-blue-700"
                      : isDark
                      ? "text-gray-400 hover:bg-white/[0.03]"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  <button
                    onClick={() => {
                      onSelect(tab.path);
                      onCloseSheet();
                    }}
                    className="flex-1 text-left text-xs font-medium truncate"
                  >
                    {tab.title}
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onPin(tab.id)}
                      className={cn(
                        "p-1 rounded-md transition-colors",
                        tab.pinned ? "text-blue-500" : "opacity-40"
                      )}
                    >
                      {tab.pinned ? <PinOff size={12} /> : <Pin size={12} />}
                    </button>
                    {!tab.pinned && (
                      <button
                        onClick={() => onClose(tab.id)}
                        className="p-1 rounded-md text-red-400 opacity-60 hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            {tabs.length === 0 && (
              <p
                className={cn(
                  "text-center text-xs py-8",
                  isDark ? "text-gray-600" : "text-gray-400"
                )}
              >
                Нет открытых вкладок
              </p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
);
MobileTabSheet.displayName = "MobileTabSheet";

// ═══════════════════════════════════════════════════════════════════
// LANGUAGE DROPDOWN
// ═══════════════════════════════════════════════════════════════════

const LanguageDropdown = memo(({ isDark }: { isDark: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentLocale, setLocale } = useLanguageStore();
  const currentLang =
    LANGUAGES.find((l) => l.code === currentLocale) || LANGUAGES[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1.5 px-2 py-1.5 rounded-lg transition-colors",
          isDark
            ? "text-gray-400 hover:bg-white/[0.06] hover:text-white"
            : "text-gray-500 hover:bg-gray-100/80 hover:text-gray-900"
        )}
      >
        <span className="text-sm">{currentLang.flag}</span>
        <span className="text-[10px] font-semibold hidden sm:block">
          {currentLang.code.toUpperCase()}
        </span>
        <ChevronDown size={12} className={cn("transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "absolute right-0 mt-2 w-44 z-50 rounded-xl shadow-2xl border overflow-hidden backdrop-blur-2xl",
                isDark
                  ? "bg-gray-900/95 border-white/[0.08]"
                  : "bg-white/95 border-gray-200/80"
              )}
            >
              <div className="p-1.5">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLocale(lang.code);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors",
                      currentLocale === lang.code
                        ? isDark
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-blue-50 text-blue-700"
                        : isDark
                        ? "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    <span className="text-base">{lang.flag}</span>
                    <span className="flex-1 text-left">{lang.name}</span>
                    {currentLocale === lang.code && (
                      <Check size={14} className="text-blue-500" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
});
LanguageDropdown.displayName = "LanguageDropdown";

// ═══════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { tabs, removeTab, togglePin } = useTabsStore();
  const { mode, toggleMode } = useThemeStore();
  const isDark = mode === "dark";

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCustomization, setShowCustomization] = useState(false);
  const [showMobileSheet, setShowMobileSheet] = useState(false);
  const [showOverflow, setShowOverflow] = useState(false);

  // Scroll state for tab bar
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      ro.disconnect();
    };
  }, [checkScroll, tabs]);

  const scrollBy = useCallback((dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 160, behavior: "smooth" });
  }, []);

  const handleTabClose = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      removeTab(id);
    },
    [removeTab]
  );

  const handleTabPin = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      togglePin(id);
    },
    [togglePin]
  );

  const sortedTabs = useMemo(() => {
    return [...tabs].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return 0;
    });
  }, [tabs]);

  const activeTab = sortedTabs.find((t) => pathname === t.path);

  return (
    <>
      <header
        className={cn(
          "h-[var(--navbar-height,56px)] border-b flex items-center z-40 transition-colors duration-300 shrink-0",
          isDark
            ? "bg-white/[0.02] backdrop-blur-xl border-white/[0.06]"
            : "bg-white/70 backdrop-blur-xl border-gray-200/60"
        )}
      >
        <div className="flex items-center w-full px-3 lg:px-4 gap-2">
          {/* ── Left: Search ── */}
          <div className="flex items-center shrink-0">
            <div
              className={cn(
                "hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-lg w-44 lg:w-56 transition-all",
                isDark
                  ? "bg-white/[0.03] border border-white/[0.06]"
                  : "bg-gray-100/50 border border-gray-200/50"
              )}
            >
              <Search size={14} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Поиск..."
                className={cn(
                  "bg-transparent border-none outline-none text-[11px] w-full placeholder-gray-500",
                  isDark ? "text-gray-300" : "text-gray-700"
                )}
              />
              <kbd
                className={cn(
                  "text-[9px] px-1.5 py-0.5 rounded border hidden lg:block shrink-0 font-mono",
                  isDark
                    ? "border-white/[0.06] text-gray-600 bg-white/[0.02]"
                    : "border-gray-200/60 text-gray-400 bg-gray-50/60"
                )}
              >
                ^/
              </kbd>
            </div>
          </div>

          {/* ── Center: Tabs (desktop) ── */}
          <div className="flex-1 flex items-center min-w-0 mx-1">
            {/* Desktop tab bar */}
            <div className="hidden md:flex items-center gap-1 flex-1 min-w-0 relative">
              {/* Scroll left */}
              {canScrollLeft && (
                <button
                  onClick={() => scrollBy(-1)}
                  className={cn(
                    "shrink-0 p-1 rounded-md z-10 transition-colors",
                    isDark
                      ? "text-gray-500 hover:bg-white/[0.06] hover:text-gray-300"
                      : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                  )}
                >
                  <ChevronLeft size={14} />
                </button>
              )}

              {/* Scrollable area */}
              <div
                ref={scrollRef}
                className="flex items-center gap-1 overflow-x-auto scrollbar-hide flex-1 min-w-0"
                style={{
                  maskImage: `linear-gradient(to right, ${canScrollLeft ? "transparent 0%, black 20px" : "black 0%"}, ${canScrollRight ? "black calc(100% - 20px), transparent 100%" : "black 100%"})`,
                  WebkitMaskImage: `linear-gradient(to right, ${canScrollLeft ? "transparent 0%, black 20px" : "black 0%"}, ${canScrollRight ? "black calc(100% - 20px), transparent 100%" : "black 100%"})`,
                }}
              >
                <AnimatePresence mode="popLayout">
                  {sortedTabs.map((tab) => (
                    <TabPill
                      key={tab.id}
                      tab={tab}
                      isActive={pathname === tab.path}
                      onClose={(e) => handleTabClose(e, tab.id)}
                      onPin={(e) => handleTabPin(e, tab.id)}
                      onSelect={() => router.push(tab.path)}
                      isDark={isDark}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Scroll right */}
              {canScrollRight && (
                <button
                  onClick={() => scrollBy(1)}
                  className={cn(
                    "shrink-0 p-1 rounded-md z-10 transition-colors",
                    isDark
                      ? "text-gray-500 hover:bg-white/[0.06] hover:text-gray-300"
                      : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                  )}
                >
                  <ChevronRight size={14} />
                </button>
              )}

              {/* Close all */}
              {tabs.length > 0 && (
                <button
                  onClick={() => useTabsStore.getState().closeAll()}
                  className={cn(
                    "shrink-0 p-1 rounded-md transition-colors",
                    isDark
                      ? "text-gray-600 hover:bg-red-500/10 hover:text-red-400"
                      : "text-gray-400 hover:bg-red-50 hover:text-red-500"
                  )}
                  title="Закрыть все"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Mobile: active tab pill + sheet trigger */}
            <div className="flex md:hidden items-center gap-1.5 flex-1 min-w-0">
              {activeTab ? (
                <button
                  onClick={() => setShowMobileSheet(true)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium truncate max-w-[180px]",
                    isDark
                      ? "bg-blue-500/[0.1] text-blue-400"
                      : "bg-blue-50 text-blue-700"
                  )}
                >
                  <Layers size={12} className="shrink-0" />
                  <span className="truncate">{activeTab.title}</span>
                  {tabs.length > 1 && (
                    <span
                      className={cn(
                        "text-[9px] px-1 py-0.5 rounded-md font-bold shrink-0",
                        isDark ? "bg-white/[0.06] text-gray-400" : "bg-blue-100 text-blue-600"
                      )}
                    >
                      +{tabs.length - 1}
                    </span>
                  )}
                </button>
              ) : tabs.length > 0 ? (
                <button
                  onClick={() => setShowMobileSheet(true)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium",
                    isDark ? "text-gray-500 hover:bg-white/[0.04]" : "text-gray-500 hover:bg-gray-100/60"
                  )}
                >
                  <Layers size={12} />
                  <span>{tabs.length} вкладок</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* ── Right: Actions ── */}
          <div className="flex items-center gap-0.5 shrink-0">
            {/* Language */}
            <LanguageDropdown isDark={isDark} />

            {/* Theme Toggle */}
            <button
              onClick={toggleMode}
              className={cn(
                "p-1.5 rounded-lg transition-colors",
                isDark
                  ? "text-gray-500 hover:bg-white/[0.06] hover:text-gray-300"
                  : "text-gray-400 hover:bg-gray-100/80 hover:text-gray-700"
              )}
              title={isDark ? "Светлая тема" : "Тёмная тема"}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Customization */}
            <button
              onClick={() => setShowCustomization(true)}
              className={cn(
                "p-1.5 rounded-lg transition-colors hidden sm:flex",
                isDark
                  ? "text-gray-500 hover:bg-white/[0.06] hover:text-gray-300"
                  : "text-gray-400 hover:bg-gray-100/80 hover:text-gray-700"
              )}
              title="Настройки интерфейса"
            >
              <Palette size={16} />
            </button>

            {/* Notifications */}
            <button
              className={cn(
                "p-1.5 rounded-lg transition-colors relative",
                isDark
                  ? "text-gray-500 hover:bg-white/[0.06] hover:text-gray-300"
                  : "text-gray-400 hover:bg-gray-100/80 hover:text-gray-700"
              )}
            >
              <Bell size={16} />
              <span
                className={cn(
                  "absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border",
                  isDark ? "border-gray-900" : "border-white"
                )}
              />
            </button>

            {/* User */}
            <div className="relative ml-0.5">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center p-0.5 rounded-lg hover:bg-white/[0.04] transition-all"
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-[11px] shadow-md"
                  style={{
                    background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                  }}
                >
                  {user?.name?.charAt(0).toUpperCase() || "A"}
                </div>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className={cn(
                        "absolute right-0 mt-2 w-56 z-50 rounded-xl shadow-2xl border overflow-hidden backdrop-blur-2xl",
                        isDark
                          ? "bg-gray-900/95 border-white/[0.08]"
                          : "bg-white/95 border-gray-200/80"
                      )}
                    >
                      <div
                        className={cn(
                          "p-3 border-b",
                          isDark ? "border-white/[0.04]" : "border-gray-100"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-lg font-bold shrink-0"
                            style={{
                              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                            }}
                          >
                            {user?.name?.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-xs truncate">
                              {user?.name}
                            </p>
                            <p
                              className={cn(
                                "text-[10px] truncate mt-0.5",
                                isDark ? "text-gray-500" : "text-gray-400"
                              )}
                            >
                              {user?.login}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-1.5">
                        <button
                          className={cn(
                            "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors",
                            isDark
                              ? "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                          )}
                        >
                          <UserIcon size={15} />
                          Мой профиль
                        </button>
                        <button
                          onClick={() => {
                            setShowUserMenu(false);
                            setShowCustomization(true);
                          }}
                          className={cn(
                            "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors",
                            isDark
                              ? "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                          )}
                        >
                          <Settings size={15} />
                          Настройки интерфейса
                        </button>
                      </div>

                      <div
                        className={cn(
                          "p-1.5 border-t",
                          isDark ? "border-white/[0.04]" : "border-gray-100"
                        )}
                      >
                        <button
                          onClick={() => {
                            logout();
                            router.push("/login");
                          }}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-red-400 hover:bg-red-400/10 transition-colors"
                        >
                          <LogOut size={15} />
                          Выйти из системы
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Tab Sheet */}
      {showMobileSheet && (
        <MobileTabSheet
          tabs={sortedTabs}
          activePath={pathname}
          isDark={isDark}
          onSelect={(path) => router.push(path)}
          onClose={(id) => removeTab(id)}
          onPin={(id) => togglePin(id)}
          onCloseSheet={() => setShowMobileSheet(false)}
        />
      )}

      {/* Customization Panel */}
      <CustomizationPanel
        isOpen={showCustomization}
        onClose={() => setShowCustomization(false)}
      />
    </>
  );
}
