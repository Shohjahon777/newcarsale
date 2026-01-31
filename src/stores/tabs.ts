"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Tab {
  id: string;
  title: string;
  path: string;
  pinned: boolean;
  active?: boolean;
}

interface TabsState {
  tabs: Tab[];
  activeTabId: string | null;
  
  addTab: (tab: Omit<Tab, "pinned">) => void;
  removeTab: (id: string) => void;
  togglePin: (id: string) => void;
  setActiveTab: (id: string) => void;
  closeAll: () => void;
}

export const useTabsStore = create<TabsState>()(
  persist(
    (set) => ({
      tabs: [],
      activeTabId: null,

      addTab: (tab) => set((state) => {
        const exists = state.tabs.find((t) => t.id === tab.id);
        if (exists) {
          return { activeTabId: tab.id };
        }
        return {
          tabs: [...state.tabs, { ...tab, pinned: false }],
          activeTabId: tab.id,
        };
      }),

      removeTab: (id) => set((state) => {
        const newTabs = state.tabs.filter((t) => t.id !== id);
        let newActiveId = state.activeTabId;
        if (state.activeTabId === id) {
          newActiveId = newTabs.length > 0 ? newTabs[newTabs.length - 1].id : null;
        }
        return {
          tabs: newTabs,
          activeTabId: newActiveId,
        };
      }),

      togglePin: (id) => set((state) => ({
        tabs: state.tabs.map((t) => 
          t.id === id ? { ...t, pinned: !t.pinned } : t
        ),
      })),

      setActiveTab: (id) => set({ activeTabId: id }),

      closeAll: () => set((state) => ({
        tabs: state.tabs.filter((t) => t.pinned),
        activeTabId: state.tabs.find((t) => t.pinned)?.id || null,
      })),
    }),
    {
      name: "tabs-storage",
    }
  )
);
