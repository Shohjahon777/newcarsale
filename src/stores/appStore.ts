"use client";

import { create } from "zustand";
import type { Locale } from "@/types";

interface AppState {
  // UI State
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // Preferences
  language: Locale;
  theme: "light" | "dark" | "system";
  
  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapse: () => void;
  setLanguage: (lang: Locale) => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
}

// Simple store without persist middleware to avoid SSR issues
export const useAppStore = create<AppState>((set) => ({
  // Initial state
  sidebarOpen: true,
  sidebarCollapsed: false,
  language: "ru",
  theme: "light",
  
  // Actions
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebarCollapse: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setLanguage: (language) => set({ language }),
  setTheme: (theme) => set({ theme }),
}));
