"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { login as apiLogin, logout as apiLogout, getSessionInfo, getSessionData } from "@/lib/api/auth";
import type { User, Filial, MenuItem, LoginRequest, SessionData } from "@/types";

interface AuthContextType {
  // State
  user: User | null;
  filial: Filial | null;
  filials: Filial[];
  menus: MenuItem[];
  isAuthenticated: boolean;
  isLoading: boolean;
  biruniLangs: Record<string, string>;
  isDemoMode: boolean;

  // Actions
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  switchFilial: (filialId: string) => Promise<void>;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Session check interval (1 minute)
const SESSION_CHECK_INTERVAL = 60000;

// Demo mode mock data
const DEMO_USER: User = {
  user_id: 'demo-user',
  name: 'Demo User',
  login: 'demo',
  photo_sha: '',
  password_change_required: 'N',
};

const DEMO_FILIAL: Filial = {
  id: 'demo-filial',
  name: 'Demo Dealership',
  name_en: 'Demo Dealership',
  color: '#8B5CF6',
  photo_sha: '',
};

const DEMO_MENUS: MenuItem[] = [
  { id: '1', parent_id: '', name: 'Dashboard', url: '/dashboard', order_no: '1' },
  { id: '1-1', parent_id: '', name: 'Панель продаж', url: '/ap/dashboards/dashsavdo', order_no: '1.5' },
  { id: '2', parent_id: '', name: 'Продажи', order_no: '2', children: [
    { id: '2-1', parent_id: '2', name: 'Склад автомобилей', url: '/form/ap/stock_list', order_no: '1' },
    { id: '2-2', parent_id: '2', name: 'Заказы', url: '/form/ap/orders', order_no: '2' },
  ]},
  { id: '3', parent_id: '', name: 'Клиенты', order_no: '3', children: [
    { id: '3-1', parent_id: '3', name: 'База клиентов', url: '/form/ap/clients', order_no: '1' },
  ]},
  { id: '4', parent_id: '', name: 'Отчёты', order_no: '4', children: [
    { id: '4-1', parent_id: '4', name: 'Аналитика продаж', url: '/form/ap/reports', order_no: '1' },
  ]},
  { id: '5', parent_id: '', name: 'Настройки', order_no: '5', children: [
    { id: '5-1', parent_id: '5', name: 'Цвета', url: '/colors', order_no: '1' },
  ]},
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [filial, setFilial] = useState<Filial | null>(null);
  const [filials, setFilials] = useState<Filial[]>([]);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [biruniLangs, setBiruniLangs] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const processSessionData = useCallback((data: SessionData, selectedFilialId?: string) => {
    setUser(data.user);
    setBiruniLangs(data.biruni_langs);

    const project = data.projects[0]; // Assuming one project for now
    if (!project) return;

    const availableFilials = project.filials.map(([id, name, photo_sha, color, name_en]) => ({
      id,
      name,
      photo_sha,
      color,
      name_en,
    }));
    setFilials(availableFilials);

    // Set default filial if not specified
    const currentFilialId = selectedFilialId || localStorage.getItem("selected_filial_id") || availableFilials[0]?.id;
    const currentFilial = availableFilials.find(f => f.id === currentFilialId) || availableFilials[0];
    
    if (currentFilial) {
      setFilial(currentFilial);
      localStorage.setItem("selected_filial_id", currentFilial.id);

      // Process menus for this filial
      const filialData = project[currentFilial.id];
      if (filialData && Array.isArray(filialData)) {
        const [menuIds, urls, names] = filialData;
        const filialMenus: MenuItem[] = [];

        // First, create a map of all menu definitions
        const menuDefs = new Map<string, { parent_id: string; order_no: string }>();
        project.menus.forEach(([id, parent_id, name, order_no]) => {
          menuDefs.set(id, { parent_id, order_no });
        });

        // Build the active menu items for this filial
        menuIds.forEach((id: string, index: number) => {
          const def = menuDefs.get(id);
          if (def) {
            const url = urls[index];
            filialMenus.push({
              id: `${id}-${url}`, // Use unique ID combining id and url
              parent_id: def.parent_id,
              name: names[index],
              url: url,
              order_no: def.order_no,
            });
          }
        });

        // Add parent menus that might not have direct URLs but are needed for structure
        const allMenuIds = new Set(filialMenus.map(m => m.id));
        const originalIdToUniqueId = new Map<string, string>();
        filialMenus.forEach(m => {
          const originalId = m.id.split('-')[0];
          originalIdToUniqueId.set(originalId, m.id);
        });

        const additionalParents: MenuItem[] = [];
        filialMenus.forEach(m => {
          let pid = m.parent_id;
          while (pid) {
            // Check if this parent (by original ID) is already represented in our unique IDs
            if (originalIdToUniqueId.has(pid)) break;

            const pdef = menuDefs.get(pid);
            const originalPDef = project.menus.find(def => def[0] === pid);
            if (pdef && originalPDef) {
              const uniquePid = `${pid}-parent`;
              const parentItem: MenuItem = {
                id: uniquePid,
                parent_id: pdef.parent_id,
                name: originalPDef[2],
                order_no: pdef.order_no,
              };
              additionalParents.push(parentItem);
              originalIdToUniqueId.set(pid, uniquePid);
              pid = pdef.parent_id;
            } else {
              break;
            }
          }
        });
        filialMenus.push(...additionalParents);

        // Helper to build tree
        const buildTree = (parentId: string = ""): MenuItem[] => {
          return filialMenus
            .filter(m => {
              // Match parent_id by checking if the parent's original ID matches the unique ID mapping
              if (parentId === "") return m.parent_id === "";
              const parentOriginalId = parentId.split('-')[0];
              return m.parent_id === parentOriginalId;
            })
            .sort((a, b) => parseInt(a.order_no) - parseInt(b.order_no))
            .map(m => ({
              ...m,
              children: buildTree(m.id),
            }));
        };

        setMenus(buildTree());
      }
    }
  }, []);

  const initAuth = useCallback(async () => {
    // Skip auth check if we're on the login page
    if (typeof window !== 'undefined' && window.location.pathname.includes('/login')) {
      setIsLoading(false);
      return;
    }
    
    try {
      const remaining = await getSessionInfo();
      if (remaining <= 0 || isNaN(remaining)) {
        setIsLoading(false);
        return;
      }
      
      const sessionData = await getSessionData();
      processSessionData(sessionData);
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to initialize auth:", error);
      setIsLoading(false);
    }
  }, [processSessionData]);

  // Check initial auth state
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Session monitoring
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(async () => {
      const remaining = await getSessionInfo();
      if (remaining <= 0) {
        setUser(null);
        setFilial(null);
        router.push("/login?expired=true");
      }
    }, SESSION_CHECK_INTERVAL);

    return () => clearInterval(interval);
  }, [user, router]);

  const handleLogin = useCallback(
    async (credentials: LoginRequest) => {
      await apiLogin(credentials);
      const sessionData = await getSessionData();
      processSessionData(sessionData);
      router.push("/ap/intro");
    },
    [processSessionData, router]
  );

  const handleLogout = useCallback(async () => {
    try {
      await apiLogout();
    } finally {
      setUser(null);
      setFilial(null);
      setFilials([]);
      setMenus([]);
      localStorage.removeItem("selected_filial_id");
      router.push("/login");
    }
  }, [router]);

  const handleSwitchFilial = useCallback(
    async (filialId: string) => {
      try {
        // In some systems, switching filial requires a backend call
        // await apiSwitchFilial(parseInt(filialId));
        const sessionData = await getSessionData();
        processSessionData(sessionData, filialId);
        // Optionally refresh data
        window.location.reload();
      } catch (error) {
        console.error("Failed to switch filial:", error);
      }
    },
    [processSessionData]
  );

  const enterDemoMode = useCallback(() => {
    setIsDemoMode(true);
    setUser(DEMO_USER);
    setFilial(DEMO_FILIAL);
    setFilials([DEMO_FILIAL]);
    setMenus(DEMO_MENUS);
    setBiruniLangs({ ru: 'Русский', en: 'English', uz: "O'zbekcha" });
    router.push('/ap/intro');
  }, [router]);

  const exitDemoMode = useCallback(() => {
    setIsDemoMode(false);
    setUser(null);
    setFilial(null);
    setFilials([]);
    setMenus([]);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        filial,
        filials,
        menus,
        isAuthenticated: !!user,
        isLoading,
        biruniLangs,
        isDemoMode,
        login: handleLogin,
        logout: handleLogout,
        switchFilial: handleSwitchFilial,
        enterDemoMode,
        exitDemoMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

/**
 * Hook to check authentication and redirect if not authenticated
 */
export function useRequireAuth() {
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!auth.isLoading && !auth.isAuthenticated) {
      router.push("/login");
    }
  }, [auth.isLoading, auth.isAuthenticated, router]);

  return auth;
}
