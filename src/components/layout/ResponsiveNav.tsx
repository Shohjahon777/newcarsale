"use client";

import React, { 
  useState, 
  useEffect, 
  useRef, 
  useCallback, 
  useMemo, 
  memo
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useThemeStore } from '@/stores/theme';
import { useLanguageStore } from '@/stores/language';
import { useTabsStore } from '@/stores/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { 
  LayoutDashboard, 
  Circle, 
  ChevronRight, 
  PanelLeftOpen, 
  PanelLeftClose, 
  Building2, 
  ChevronsUpDown, 
  LogOut 
} from 'lucide-react';
import ReactDOM from 'react-dom';
import { cn } from '@/lib/utils';
import type { MenuItem, Filial } from '@/types';

// ═══════════════════════════════════════════════════════════════════
// CONSTANTS AND STYLES
// ═══════════════════════════════════════════════════════════════════

const iconCache = new Map<string, React.ReactNode>();

const getIcon = (iconName: string, color: string, size: number = 18): React.ReactNode => {
  const cacheKey = `${iconName}-${color}-${size}`;
  
  if (iconCache.has(cacheKey)) {
    return iconCache.get(cacheKey);
  }

  // Use a mapping for dynamic icons to avoid importing the whole library
  const IconComponent = iconName === 'LayoutDashboard' ? LayoutDashboard : Circle;
  
  const icon = <IconComponent size={size} strokeWidth={2} color={color} />;
  iconCache.set(cacheKey, icon);
  return icon;
};

// ═══════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════════

const Portal = memo(({ children }: { children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return ReactDOM.createPortal(children, document.body);
});

Portal.displayName = 'Portal';

const Tooltip = memo(({ label, position, isDark }: { 
  label: string; 
  position: { top: number; left: number }; 
  isDark: boolean 
}) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -10 }}
    className={cn(
      "fixed z-[9999] px-3 py-1.5 rounded-md shadow-xl whitespace-nowrap pointer-events-none text-xs font-medium",
      isDark ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-900 border border-gray-200"
    )}
    style={{ top: position.top, left: position.left, transform: 'translateY(-50%)' }}
  >
    {label}
  </motion.div>
));

Tooltip.displayName = 'Tooltip';

interface NavItemProps {
  item: MenuItem;
  depth?: number;
  isCollapsed: boolean;
  isDark: boolean;
  activePath: string;
  onMenuClick: (item: MenuItem) => void;
}

const NavItemComponent = memo(({ item, depth = 0, isCollapsed, isDark, activePath, onMenuClick }: NavItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });
  const itemRef = useRef<HTMLDivElement>(null);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = activePath === item.url || (hasChildren && item.children?.some(c => activePath === c.url));

  const handleMouseEnter = useCallback(() => {
    if (isCollapsed && itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      setTooltipPos({ top: rect.top + rect.height / 2, left: rect.right + 10 });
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

  return (
    <div className="w-full">
      <div 
        ref={itemRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link 
          href={item.url || '#'} 
          onClick={toggleOpen}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
            isActive ? (isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-50 text-purple-600") : 
                       (isDark ? "text-gray-400 hover:bg-gray-800/50 hover:text-gray-200" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"),
            isCollapsed && "justify-center px-0"
          )}
        >
          <div className={cn(
            "flex-shrink-0 transition-transform duration-200",
            isActive && "scale-110"
          )}>
            {getIcon(item.id === '1' ? 'LayoutDashboard' : 'Circle', isActive ? (isDark ? '#a78bfa' : '#8b5cf6') : (isDark ? '#9ca3af' : '#6b7280'), 18)}
          </div>

          {!isCollapsed && (
            <>
              <span className="flex-1 text-[13px] font-medium truncate">{item.name}</span>
              {hasChildren && (
                <ChevronRight 
                  size={14} 
                  className={cn("transition-transform duration-200", isOpen && "rotate-90")} 
                />
              )}
            </>
          )}

          {isActive && !isCollapsed && (
            <motion.div 
              layoutId="nav-active"
              className="absolute left-0 w-1 h-5 bg-purple-500 rounded-r-full"
            />
          )}
        </Link>
      </div>

      <AnimatePresence>
        {hasChildren && isOpen && !isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-4 mt-1 border-l border-gray-200 dark:border-gray-800 pl-2 space-y-1"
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

      <AnimatePresence>
        {isCollapsed && isHovered && (
          <Portal>
            <Tooltip label={item.name} position={tooltipPos} isDark={isDark} />
          </Portal>
        )}
      </AnimatePresence>
    </div>
  );
});

NavItemComponent.displayName = 'NavItemComponent';

// ═══════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════

export default function ResponsiveNav() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showFilialSelector, setShowFilialSelector] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, menus, filials, filial, switchFilial, biruniLangs } = useAuth();
  const { addTab } = useTabsStore();
  const { mode, setMode } = useThemeStore();
  const isDark = mode === 'dark';
  const { currentLocale, setLocale } = useLanguageStore();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleMenuClick = useCallback((item: MenuItem) => {
    if (item.url) {
      addTab({
        id: item.id,
        title: item.name,
        path: item.url,
      });
    }
  }, [addTab]);

  return (
    <LayoutGroup>
      <motion.aside
        className={cn(
          "relative h-screen flex flex-col transition-all duration-300 ease-in-out border-r",
          isDark ? "bg-[#1e1e2d] border-gray-800" : "bg-white border-gray-200"
        )}
        animate={{ width: isCollapsed ? 70 : 265 }}
      >
        {/* Header / Logo */}
        <div className="flex items-center h-[65px] px-6 border-b border-gray-800/10 dark:border-gray-800/50">
          {!isCollapsed && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white">
                <LayoutDashboard size={20} fill="currentColor" />
              </div>
              <span className={cn("font-bold text-lg tracking-tight", isDark ? "text-white" : "text-gray-900")}>
                DealerApps
              </span>
            </Link>
          )}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn(
              "ml-auto p-1.5 rounded-md transition-colors",
              isDark ? "text-gray-500 hover:bg-gray-800 hover:text-white" : "text-gray-400 hover:bg-gray-100 hover:text-gray-900"
            )}
          >
            {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        {/* Filial Selector */}
        {!isCollapsed && (
          <div className="px-4 py-4">
            <button 
              onClick={() => setShowFilialSelector(!showFilialSelector)}
              className={cn(
                "w-full flex items-center gap-3 p-2.5 rounded-xl transition-all border",
                isDark ? "bg-gray-800/30 border-gray-700/50 text-gray-300 hover:bg-gray-800/50" : 
                         "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
              )}
            >
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-500">
                <Building2 size={18} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[10px] uppercase font-bold tracking-wider opacity-50">Филиал</p>
                <p className="text-xs font-semibold truncate">{filial?.name || 'Выберите филиал'}</p>
              </div>
              <ChevronsUpDown size={14} className="opacity-50" />
            </button>

            <AnimatePresence>
              {showFilialSelector && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={cn(
                    "absolute left-4 right-4 mt-2 z-50 rounded-xl shadow-2xl border overflow-hidden max-h-[300px] overflow-y-auto",
                    isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                  )}
                >
                  {filials.map(f => (
                    <button
                      key={f.id}
                      onClick={() => {
                        switchFilial(f.id);
                        setShowFilialSelector(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 text-left transition-colors text-xs font-medium",
                        f.id === filial?.id ? (isDark ? "bg-purple-500/20 text-purple-400" : "bg-purple-50 text-purple-600") :
                                              (isDark ? "text-gray-400 hover:bg-gray-700/50" : "text-gray-600 hover:bg-gray-50")
                      )}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: f.color || '#8b5cf6' }} />
                      {f.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-hide">
          {menus.map((item, index) => (
            <NavItemComponent 
              key={item.id || `menu-${index}`} 
              item={item} 
              isCollapsed={isCollapsed} 
              isDark={isDark} 
              activePath={pathname}
              onMenuClick={handleMenuClick}
            />
          ))}
        </div>

        {/* Footer / User */}
        <div className={cn(
          "p-4 border-t",
          isDark ? "border-gray-800" : "border-gray-100"
        )}>
          <div className={cn(
            "flex items-center gap-3 p-2 rounded-xl transition-all",
            isCollapsed ? "justify-center" : (isDark ? "bg-gray-800/30" : "bg-gray-50")
          )}>
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {user?.name?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />
            </div>

            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className={cn("text-xs font-bold truncate", isDark ? "text-white" : "text-gray-900")}>
                  {user?.name}
                </p>
                <p className={cn("text-[10px] truncate opacity-50", isDark ? "text-gray-400" : "text-gray-500")}>
                  {user?.login}
                </p>
              </div>
            )}

            {!isCollapsed && (
              <button 
                onClick={handleLogout}
                className={cn(
                  "p-1.5 rounded-md transition-colors",
                  isDark ? "text-gray-500 hover:text-red-400 hover:bg-red-400/10" : "text-gray-400 hover:text-red-600 hover:bg-red-50"
                )}
              >
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      </motion.aside>
    </LayoutGroup>
  );
}
