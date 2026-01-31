"use client";

import React, { useState, useCallback, useMemo, memo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Pin, 
  PinOff, 
  X, 
  ChevronDown, 
  Search, 
  Bell, 
  MessageSquare, 
  LayoutGrid,
  User as UserIcon,
  Settings,
  LogOut,
  Building2,
  Globe,
  Sun,
  Moon,
  Palette,
  Check
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTabsStore, type Tab } from "@/stores/tabs";
import { useThemeStore } from "@/stores/theme";
import { useLanguageStore } from "@/stores/language";
import { useCustomizationStore, useColors } from "@/stores/customization";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CustomizationPanel } from "./CustomizationPanel";

// ═══════════════════════════════════════════════════════════════════
// LANGUAGE CONFIG
// ═══════════════════════════════════════════════════════════════════

const LANGUAGES = [
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'uz', name: 'O\'zbekcha', flag: '🇺🇿' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
] as const;

// ═══════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════════

const TabItem = memo(({ 
  tab, 
  isActive, 
  onClose, 
  onPin, 
  onSelect,
  isDark 
}: { 
  tab: Tab; 
  isActive: boolean; 
  onClose: (e: React.MouseEvent) => void; 
  onPin: (e: React.MouseEvent) => void;
  onSelect: () => void;
  isDark: boolean;
}) => {
  const colors = useColors();
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onClick={onSelect}
      className={cn(
        "group relative flex items-center gap-2 px-4 py-2 cursor-pointer transition-all duration-200 border-b-2",
        isActive 
          ? "border-[var(--primary)] bg-[var(--primary)]/5 text-[var(--primary)]" 
          : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
      )}
    >
      <span className="text-xs font-semibold whitespace-nowrap">{tab.title}</span>
      
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={onPin}
          className={cn(
            "p-0.5 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors",
            tab.pinned && "text-[var(--primary)] opacity-100"
          )}
        >
          {tab.pinned ? <PinOff size={12} /> : <Pin size={12} />}
        </button>
        {!tab.pinned && (
          <button 
            onClick={onClose}
            className="p-0.5 rounded-md hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/30 transition-colors"
          >
            <X size={12} />
          </button>
        )}
      </div>
    </motion.div>
  );
});

TabItem.displayName = 'TabItem';

// ═══════════════════════════════════════════════════════════════════
// LANGUAGE DROPDOWN
// ═══════════════════════════════════════════════════════════════════

const LanguageDropdown = memo(({ isDark }: { isDark: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentLocale, setLocale } = useLanguageStore();
  
  const currentLang = LANGUAGES.find(l => l.code === currentLocale) || LANGUAGES[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors",
          isDark 
            ? "text-gray-400 hover:bg-gray-800 hover:text-white" 
            : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        )}
      >
        <span className="text-base">{currentLang.flag}</span>
        <span className="text-xs font-medium hidden sm:block">{currentLang.code.toUpperCase()}</span>
        <ChevronDown size={14} className={cn("transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className={cn(
                "absolute right-0 mt-2 w-48 z-50 rounded-xl shadow-2xl border overflow-hidden",
                isDark ? "bg-[#1e1e2d] border-gray-800" : "bg-white border-gray-200"
              )}
            >
              <div className="p-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLocale(lang.code);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                      currentLocale === lang.code 
                        ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                        : isDark 
                          ? "text-gray-400 hover:bg-gray-800 hover:text-white" 
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    )}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="flex-1 text-left">{lang.name}</span>
                    {currentLocale === lang.code && (
                      <Check size={16} className="text-[var(--primary)]" />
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

LanguageDropdown.displayName = 'LanguageDropdown';

// ═══════════════════════════════════════════════════════════════════
// FILIAL DROPDOWN
// ═══════════════════════════════════════════════════════════════════

const FilialDropdown = memo(({ isDark }: { isDark: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { filial, filials, switchFilial } = useAuth();
  
  if (!filials || filials.length <= 1) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors",
          isDark 
            ? "text-gray-400 hover:bg-gray-800 hover:text-white" 
            : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        )}
      >
        <Building2 size={16} />
        <span className="text-xs font-medium max-w-24 truncate hidden sm:block">
          {filial?.name || 'Филиал'}
        </span>
        <ChevronDown size={14} className={cn("transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className={cn(
                "absolute right-0 mt-2 w-64 z-50 rounded-xl shadow-2xl border overflow-hidden",
                isDark ? "bg-[#1e1e2d] border-gray-800" : "bg-white border-gray-200"
              )}
            >
              <div className="p-2 max-h-64 overflow-y-auto">
                {filials.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => {
                      switchFilial(f.id);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                      filial?.id === f.id 
                        ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                        : isDark 
                          ? "text-gray-400 hover:bg-gray-800 hover:text-white" 
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    )}
                  >
                    <Building2 size={16} />
                    <span className="flex-1 text-left truncate">{f.name}</span>
                    {filial?.id === f.id && (
                      <Check size={16} className="text-[var(--primary)]" />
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

FilialDropdown.displayName = 'FilialDropdown';

// ═══════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { tabs, activeTabId, removeTab, togglePin, setActiveTab } = useTabsStore();
  const { mode, toggleMode } = useThemeStore();
  const isDark = mode === 'dark';

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCustomization, setShowCustomization] = useState(false);

  const handleTabClose = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeTab(id);
  }, [removeTab]);

  const handleTabPin = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    togglePin(id);
  }, [togglePin]);

  const sortedTabs = useMemo(() => {
    return [...tabs].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return 0;
    });
  }, [tabs]);

  return (
    <>
      <header className={cn(
        "h-[var(--navbar-height,65px)] border-b flex flex-col z-40 transition-colors duration-300",
        isDark ? "bg-[#1e1e2d] border-gray-800" : "bg-white border-gray-200"
      )}>
        <div className="flex items-center justify-between px-4 lg:px-6 h-full gap-4">
          {/* Left: Search */}
          <div className="flex items-center gap-4 flex-1">
            <div className={cn(
              "hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg w-48 lg:w-64 transition-all",
              isDark ? "bg-gray-800/50 border border-gray-700" : "bg-gray-100 border border-gray-200"
            )}>
              <Search size={16} className="text-gray-500" />
              <input 
                type="text" 
                placeholder="Поиск..." 
                className={cn(
                  "bg-transparent border-none outline-none text-xs w-full placeholder-gray-500",
                  isDark ? "text-gray-300" : "text-gray-700"
                )}
              />
              <kbd className={cn(
                "text-[10px] opacity-50 px-1.5 py-0.5 rounded border hidden lg:block",
                isDark ? "border-gray-700" : "border-gray-300"
              )}>
                Ctrl+/
              </kbd>
            </div>
          </div>

          {/* Center: Tabs */}
          <div className="flex-1 flex items-center justify-center overflow-x-auto scrollbar-hide h-full mx-2">
            <div className="flex items-center h-full">
              <AnimatePresence mode="popLayout">
                {sortedTabs.map((tab) => (
                  <TabItem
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
              
              {tabs.length > 0 && (
                <button 
                  onClick={() => useTabsStore.getState().closeAll()}
                  className="ml-2 p-1.5 rounded-md hover:bg-red-500/10 text-gray-500 hover:text-red-500 transition-all"
                  title="Закрыть все"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 flex-1 justify-end">
            {/* Filial Switcher */}
            <FilialDropdown isDark={isDark} />
            
            {/* Language Switcher */}
            <LanguageDropdown isDark={isDark} />

            {/* Theme Toggle */}
            <button 
              onClick={toggleMode}
              className={cn(
                "p-2 rounded-lg transition-colors",
                isDark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              )}
              title={isDark ? 'Светлая тема' : 'Тёмная тема'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Customization Panel Trigger */}
            <button 
              onClick={() => setShowCustomization(true)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                isDark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              )}
              title="Настройки интерфейса"
            >
              <Palette size={18} />
            </button>

            {/* Notifications */}
            <button className={cn(
              "p-2 rounded-lg transition-colors relative",
              isDark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            )}>
              <Bell size={18} />
              <span className={cn(
                "absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2",
                isDark ? "border-[#1e1e2d]" : "border-white"
              )} />
            </button>

            {/* User Menu */}
            <div className="relative ml-1">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-800/30 transition-all"
              >
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg"
                  style={{ background: `linear-gradient(135deg, var(--primary), var(--primary-dark))` }}
                >
                  {user?.name?.charAt(0).toUpperCase() || 'A'}
                </div>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className={cn(
                        "absolute right-0 mt-2 w-64 z-50 rounded-xl shadow-2xl border overflow-hidden",
                        isDark ? "bg-[#1e1e2d] border-gray-800" : "bg-white border-gray-200"
                      )}
                    >
                      <div className={cn(
                        "p-4 border-b",
                        isDark ? "border-gray-800" : "border-gray-200"
                      )}>
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl font-bold"
                            style={{ background: `linear-gradient(135deg, var(--primary), var(--primary-dark))` }}
                          >
                            {user?.name?.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.login}</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-2">
                        <button className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                          isDark 
                            ? "text-gray-400 hover:bg-gray-800 hover:text-white" 
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        )}>
                          <UserIcon size={18} />
                          Мой профиль
                        </button>
                        <button 
                          onClick={() => {
                            setShowUserMenu(false);
                            setShowCustomization(true);
                          }}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                            isDark 
                              ? "text-gray-400 hover:bg-gray-800 hover:text-white" 
                              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                          )}
                        >
                          <Settings size={18} />
                          Настройки интерфейса
                        </button>
                      </div>

                      <div className={cn(
                        "p-2 border-t",
                        isDark ? "border-gray-800" : "border-gray-200"
                      )}>
                        <button 
                          onClick={() => {
                            logout();
                            router.push('/login');
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-400/10 transition-colors"
                        >
                          <LogOut size={18} />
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

      {/* Customization Panel */}
      <CustomizationPanel 
        isOpen={showCustomization} 
        onClose={() => setShowCustomization(false)} 
      />
    </>
  );
}
