"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  memo,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useThemeStore } from "@/stores/theme";
import { useCustomizationStore, SIDEBAR_STYLES } from "@/stores/customization";
import { useTabsStore } from "@/stores/tabs";
import { useAuth } from "@/contexts/AuthContext";
import {
  ChevronRight,
  PanelLeftOpen,
  PanelLeftClose,
  Building2,
  ChevronsUpDown,
  LogOut,
  Search,
  X,
  Car,
} from "lucide-react";
import ReactDOM from "react-dom";
import { cn } from "@/lib/utils";
import { getNavIcon, LayoutDashboard } from "./nav-icons";
import type { MenuItem } from "@/types";

// ═══════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════

/** Recursively filter menu tree by search query */
function filterMenus(items: MenuItem[], q: string): MenuItem[] {
  if (!q) return items;
  const lower = q.toLowerCase();
  return items.reduce<MenuItem[]>((acc, item) => {
    const nameMatch = item.name.toLowerCase().includes(lower);
    const filteredChildren = item.children ? filterMenus(item.children, q) : [];
    if (nameMatch || filteredChildren.length > 0) {
      acc.push({ ...item, children: filteredChildren.length > 0 ? filteredChildren : item.children });
    }
    return acc;
  }, []);
}

// ═══════════════════════════════════════════════════════════════════
// PORTAL / TOOLTIP
// ═══════════════════════════════════════════════════════════════════

const Portal = memo(({ children }: { children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return ReactDOM.createPortal(children, document.body);
});
Portal.displayName = "Portal";

const Tooltip = memo(
  ({
    label,
    position,
    isDark,
  }: {
    label: string;
    position: { top: number; left: number };
    isDark: boolean;
  }) => (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "fixed z-[9999] px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap pointer-events-none text-xs font-medium",
        isDark
          ? "bg-gray-800/95 text-white border border-white/[0.08] backdrop-blur-xl"
          : "bg-white/95 text-gray-900 border border-gray-200 backdrop-blur-xl shadow-lg"
      )}
      style={{
        top: position.top,
        left: position.left,
        transform: "translateY(-50%)",
      }}
    >
      {label}
    </motion.div>
  )
);
Tooltip.displayName = "Tooltip";

// ═══════════════════════════════════════════════════════════════════
// FLYOUT (collapsed sub-menu)
// ═══════════════════════════════════════════════════════════════════

const Flyout = memo(
  ({
    items,
    position,
    isDark,
    activePath,
    onMenuClick,
    parentLabel,
  }: {
    items: MenuItem[];
    position: { top: number; left: number };
    isDark: boolean;
    activePath: string;
    onMenuClick: (item: MenuItem) => void;
    parentLabel: string;
  }) => (
    <motion.div
      initial={{ opacity: 0, x: -8, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -8, scale: 0.96 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed z-[9999] min-w-[180px] rounded-xl border shadow-xl overflow-hidden backdrop-blur-2xl",
        isDark
          ? "bg-gray-900/95 border-white/[0.08]"
          : "bg-white/95 border-gray-200/80"
      )}
      style={{ top: position.top, left: position.left }}
    >
      <div
        className={cn(
          "px-3 py-2 text-[10px] font-bold uppercase tracking-wider",
          isDark ? "text-gray-500" : "text-gray-400"
        )}
      >
        {parentLabel}
      </div>
      {items.map((child) => {
        const isChildActive = activePath === child.url;
        return (
          <button
            key={child.id}
            onClick={() => onMenuClick(child)}
            className={cn(
              "w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors",
              isChildActive
                ? isDark
                  ? "bg-blue-500/10 text-blue-400"
                  : "bg-blue-50 text-blue-700"
                : isDark
                ? "text-gray-400 hover:bg-white/[0.04] hover:text-gray-200"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            {child.name}
          </button>
        );
      })}
    </motion.div>
  )
);
Flyout.displayName = "Flyout";

// ═══════════════════════════════════════════════════════════════════
// NAV ITEM
// ═══════════════════════════════════════════════════════════════════

interface NavItemProps {
  item: MenuItem;
  depth?: number;
  isCollapsed: boolean;
  isDark: boolean;
  activePath: string;
  onMenuClick: (item: MenuItem) => void;
}

const NavItemComponent = memo(
  ({
    item,
    depth = 0,
    isCollapsed,
    isDark,
    activePath,
    onMenuClick,
  }: NavItemProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [flyoutPos, setFlyoutPos] = useState({ top: 0, left: 0 });
    const itemRef = useRef<HTMLDivElement>(null);
    const hasChildren = item.children && item.children.length > 0;
    const isActive =
      activePath === item.url ||
      (hasChildren && item.children?.some((c) => activePath === c.url));

    // Resolve icon from name
    const Icon = useMemo(() => getNavIcon(item.name), [item.name]);

    const handleMouseEnter = useCallback(() => {
      if (isCollapsed && itemRef.current) {
        const rect = itemRef.current.getBoundingClientRect();
        setFlyoutPos({ top: rect.top, left: rect.right + 8 });
        setIsHovered(true);
      }
    }, [isCollapsed]);

    const toggleOpen = (e: React.MouseEvent) => {
      if (hasChildren) {
        e.preventDefault();
        setIsOpen(!isOpen);
      } else {
        onMenuClick(item);
      }
    };

    const isTopLevel = depth === 0;

    return (
      <div className="w-full">
        <div
          ref={itemRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Link
            href={item.url || "#"}
            onClick={toggleOpen}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group relative",
              isActive
                ? isDark
                  ? "bg-blue-500/[0.08] text-white"
                  : "bg-blue-50/80 text-blue-700"
                : isDark
                ? "text-gray-500 hover:bg-white/[0.04] hover:text-gray-300"
                : "text-gray-500 hover:bg-gray-100/60 hover:text-gray-900",
              isCollapsed && "justify-center px-2"
            )}
          >
            {/* Active bar */}
            {isActive && !isCollapsed && (
              <motion.div
                layoutId="nav-active-bar"
                className="absolute left-0 w-[3px] h-5 bg-blue-500 rounded-r-full"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}

            {/* Icon */}
            <div
              className={cn(
                "flex-shrink-0 transition-all duration-200",
                isActive && isTopLevel && (isDark ? "text-blue-400" : "text-blue-600"),
                // icon glow on active
                isActive &&
                  isTopLevel &&
                  "p-1.5 rounded-lg " +
                    (isDark ? "bg-blue-500/10" : "bg-blue-100/60"),
                !isActive && isTopLevel && "p-1.5",
                // micro shift on hover
                "group-hover:translate-x-[1px]"
              )}
            >
              <Icon
                size={isTopLevel ? 18 : 15}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
            </div>

            {!isCollapsed && (
              <>
                <span
                  className={cn(
                    "flex-1 font-medium truncate",
                    isTopLevel ? "text-[13px]" : "text-[12px]"
                  )}
                >
                  {item.name}
                </span>
                {hasChildren && (
                  <ChevronRight
                    size={14}
                    className={cn(
                      "transition-transform duration-200 opacity-40",
                      isOpen && "rotate-90 opacity-70"
                    )}
                  />
                )}
              </>
            )}
          </Link>
        </div>

        {/* Expanded children (expanded sidebar) */}
        <AnimatePresence>
          {hasChildren && isOpen && !isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className={cn(
                "overflow-hidden ml-5 mt-0.5 pl-3 space-y-0.5 border-l",
                isDark ? "border-white/[0.04]" : "border-gray-200/60"
              )}
            >
              {item.children?.map((child, index) => (
                <NavItemComponent
                  key={child.id || `child-${index}`}
                  item={child}
                  depth={depth + 1}
                  isCollapsed={isCollapsed}
                  isDark={isDark}
                  activePath={activePath}
                  onMenuClick={onMenuClick}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed tooltip / flyout */}
        <AnimatePresence>
          {isCollapsed && isHovered && (
            <Portal>
              {hasChildren && item.children && item.children.length > 0 ? (
                <Flyout
                  items={item.children}
                  position={flyoutPos}
                  isDark={isDark}
                  activePath={activePath}
                  onMenuClick={onMenuClick}
                  parentLabel={item.name}
                />
              ) : (
                <Tooltip
                  label={item.name}
                  position={{ top: flyoutPos.top + 18, left: flyoutPos.left }}
                  isDark={isDark}
                />
              )}
            </Portal>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
NavItemComponent.displayName = "NavItemComponent";

// ═══════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════

export default function ResponsiveNav() {
  const [showFilialSelector, setShowFilialSelector] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, menus, filials, filial, switchFilial } = useAuth();
  const { addTab } = useTabsStore();
  const { mode } = useThemeStore();
  const isDark = mode === "dark";
  const sidebarWidth = useCustomizationStore((s) => s.sidebarWidth);
  const isCollapsed = useCustomizationStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useCustomizationStore((s) => s.toggleSidebar);
  const sidebarStyle = useCustomizationStore((s) => s.sidebarStyle);
  const sidebarStyleConfig = useMemo(
    () => SIDEBAR_STYLES[sidebarStyle],
    [sidebarStyle]
  );
  const sidebarBg = useMemo(
    () => (isDark ? sidebarStyleConfig.backgroundDark : sidebarStyleConfig.background),
    [isDark, sidebarStyleConfig]
  );

  // Filtered menus
  const filteredMenus = useMemo(
    () => filterMenus(menus, searchQuery),
    [menus, searchQuery]
  );

  // Ctrl+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (isCollapsed) toggleSidebar();
        setTimeout(() => searchRef.current?.focus(), 100);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isCollapsed, toggleSidebar]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleMenuClick = useCallback(
    (item: MenuItem) => {
      if (item.url) {
        addTab({ id: item.id, title: item.name, path: item.url });
      }
    },
    [addTab]
  );

  return (
    <LayoutGroup>
      <motion.aside
        className={cn(
          "relative h-screen flex flex-col transition-all duration-300 ease-in-out border-r",
          sidebarStyleConfig.blur && "backdrop-blur-md"
        )}
        style={{
          background: sidebarBg,
          borderColor: isDark
            ? sidebarStyleConfig.borderColorDark
            : sidebarStyleConfig.borderColor,
        }}
        animate={{ width: isCollapsed ? 72 : sidebarWidth }}
      >
        {/* ─── Header / Logo ─── */}
        <div
          className={cn(
            "flex items-center h-[60px] border-b shrink-0",
            isDark ? "border-white/[0.04]" : "border-gray-200/60",
            isCollapsed ? "justify-center px-2" : "px-5"
          )}
        >
          {isCollapsed ? (
            // Logo icon only when collapsed
            <Link
              href="/ap/intro"
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-md shadow-blue-600/20"
            >
              <Car size={18} />
            </Link>
          ) : (
            <Link href="/ap/intro" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
                <Car size={18} />
              </div>
              <span
                className={cn(
                  "font-bold text-[15px] tracking-tight",
                  isDark ? "text-white" : "text-gray-900"
                )}
              >
                DealerApps
              </span>
            </Link>
          )}

          {!isCollapsed && (
            <button
              onClick={toggleSidebar}
              className={cn(
                "ml-auto p-1.5 rounded-lg transition-colors",
                isDark
                  ? "text-gray-600 hover:bg-white/[0.06] hover:text-gray-300"
                  : "text-gray-400 hover:bg-gray-100/80 hover:text-gray-700"
              )}
            >
              <PanelLeftClose size={16} />
            </button>
          )}
        </div>

        {/* ─── Filial Selector ─── */}
        {!isCollapsed ? (
          <div className="px-3 pt-3 pb-1 shrink-0">
            <button
              onClick={() => setShowFilialSelector(!showFilialSelector)}
              className={cn(
                "w-full flex items-center gap-2.5 p-2 rounded-xl transition-all border",
                isDark
                  ? "bg-white/[0.02] border-white/[0.05] text-gray-400 hover:bg-white/[0.04]"
                  : "bg-gray-50/60 border-gray-200/50 text-gray-600 hover:bg-gray-100/60"
              )}
            >
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                <Building2 size={14} />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-[10px] uppercase font-semibold tracking-wider opacity-40 leading-none">
                  Филиал
                </p>
                <p className="text-[11px] font-semibold truncate mt-0.5 leading-none">
                  {filial?.name || "Выберите"}
                </p>
              </div>
              <ChevronsUpDown size={12} className="opacity-30 shrink-0" />
            </button>

            <AnimatePresence>
              {showFilialSelector && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "absolute left-3 right-3 mt-1.5 z-50 rounded-xl shadow-2xl border overflow-hidden max-h-[260px] overflow-y-auto backdrop-blur-2xl",
                    isDark
                      ? "bg-gray-900/95 border-white/[0.08]"
                      : "bg-white/95 border-gray-200/80"
                  )}
                >
                  {filials.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        switchFilial(f.id);
                        setShowFilialSelector(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors text-[11px] font-medium",
                        f.id === filial?.id
                          ? isDark
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-blue-50 text-blue-700"
                          : isDark
                          ? "text-gray-400 hover:bg-white/[0.04]"
                          : "text-gray-600 hover:bg-gray-50"
                      )}
                    >
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: f.color || "#3b82f6" }}
                      />
                      {f.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          // Collapsed: filial icon
          <div className="flex justify-center py-3 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Building2 size={15} />
            </div>
          </div>
        )}

        {/* ─── Search ─── */}
        {!isCollapsed ? (
          <div className="px-3 pb-2 shrink-0">
            <div className="relative">
              <Search
                size={13}
                className={cn(
                  "absolute left-2.5 top-1/2 -translate-y-1/2",
                  isDark ? "text-gray-600" : "text-gray-400"
                )}
              />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск..."
                className={cn(
                  "w-full pl-8 pr-14 py-1.5 rounded-lg text-[11px] outline-none transition-all border",
                  isDark
                    ? "bg-white/[0.02] border-white/[0.05] text-gray-300 placeholder-gray-600 focus:border-blue-500/30 focus:bg-white/[0.04]"
                    : "bg-gray-50/40 border-gray-200/50 text-gray-700 placeholder-gray-400 focus:border-blue-400/50 focus:bg-white"
                )}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {searchQuery ? (
                  <button
                    onClick={() => setSearchQuery("")}
                    className={cn(
                      "p-0.5 rounded transition-colors",
                      isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    <X size={11} />
                  </button>
                ) : (
                  <kbd
                    className={cn(
                      "text-[9px] px-1.5 py-0.5 rounded border font-mono",
                      isDark
                        ? "bg-white/[0.03] border-white/[0.06] text-gray-600"
                        : "bg-gray-100/60 border-gray-200/60 text-gray-400"
                    )}
                  >
                    ^K
                  </kbd>
                )}
              </div>
            </div>
          </div>
        ) : (
          // Collapsed: search icon that expands sidebar
          <div className="flex justify-center pb-2 shrink-0">
            <button
              onClick={() => {
                toggleSidebar();
                setTimeout(() => searchRef.current?.focus(), 200);
              }}
              className={cn(
                "p-2 rounded-lg transition-colors",
                isDark
                  ? "text-gray-600 hover:text-gray-400 hover:bg-white/[0.04]"
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-100/60"
              )}
            >
              <Search size={16} />
            </button>
          </div>
        )}

        {/* ─── Section divider ─── */}
        <div className="px-3 shrink-0">
          {!isCollapsed && (
            <p
              className={cn(
                "text-[9px] font-bold uppercase tracking-[0.15em] mb-1 px-3",
                isDark ? "text-gray-700" : "text-gray-300"
              )}
            >
              Навигация
            </p>
          )}
          <div
            className={cn(
              "h-px",
              isDark
                ? "bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
                : "bg-gradient-to-r from-transparent via-gray-200/50 to-transparent"
            )}
          />
        </div>

        {/* ─── Navigation (scrollable) ─── */}
        <div
          className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5 scrollbar-hide relative"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 8px, black calc(100% - 8px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 8px, black calc(100% - 8px), transparent 100%)",
          }}
        >
          {filteredMenus.length > 0 ? (
            filteredMenus.map((item, index) => (
              <NavItemComponent
                key={item.id || `menu-${index}`}
                item={item}
                isCollapsed={isCollapsed}
                isDark={isDark}
                activePath={pathname}
                onMenuClick={handleMenuClick}
              />
            ))
          ) : (
            <div className="px-3 py-8 text-center">
              <p
                className={cn(
                  "text-[11px]",
                  isDark ? "text-gray-600" : "text-gray-400"
                )}
              >
                Ничего не найдено
              </p>
            </div>
          )}
        </div>

        {/* ─── Footer divider ─── */}
        <div className="px-3 shrink-0">
          <div
            className={cn(
              "h-px",
              isDark
                ? "bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
                : "bg-gradient-to-r from-transparent via-gray-200/50 to-transparent"
            )}
          />
        </div>

        {/* ─── Footer / User ─── */}
        <div className="p-3 shrink-0">
          <div
            className={cn(
              "flex items-center gap-2.5 p-2 rounded-xl transition-all",
              isCollapsed
                ? "justify-center"
                : isDark
                ? "bg-white/[0.02]"
                : "bg-gray-50/60"
            )}
          >
            <div className="relative flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-blue-600/15">
                {user?.name?.charAt(0).toUpperCase() || "A"}
              </div>
              <div
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border-[1.5px]",
                  isDark ? "border-gray-900" : "border-white"
                )}
              />
            </div>

            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "text-[11px] font-semibold truncate leading-none",
                    isDark ? "text-gray-200" : "text-gray-900"
                  )}
                >
                  {user?.name}
                </p>
                <p
                  className={cn(
                    "text-[10px] truncate mt-1 leading-none",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  {user?.login}
                </p>
              </div>
            )}

            {!isCollapsed && (
              <button
                onClick={handleLogout}
                className={cn(
                  "p-1.5 rounded-lg transition-colors",
                  isDark
                    ? "text-gray-600 hover:text-red-400 hover:bg-red-400/10"
                    : "text-gray-400 hover:text-red-600 hover:bg-red-50"
                )}
              >
                <LogOut size={14} />
              </button>
            )}
          </div>

          {/* Expand button when collapsed */}
          {isCollapsed && (
            <button
              onClick={toggleSidebar}
              className={cn(
                "w-full mt-2 p-1.5 rounded-lg flex items-center justify-center transition-colors",
                isDark
                  ? "text-gray-600 hover:bg-white/[0.04] hover:text-gray-400"
                  : "text-gray-400 hover:bg-gray-100/60 hover:text-gray-600"
              )}
            >
              <PanelLeftOpen size={15} />
            </button>
          )}
        </div>
      </motion.aside>
    </LayoutGroup>
  );
}
