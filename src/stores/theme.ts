// src/stores/theme.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ThemeMode = 'light' | 'dark'

interface ThemeState {
    mode: ThemeMode
    setMode: (mode: ThemeMode) => void
    toggleMode: () => void
    initializeTheme: () => void
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set, get) => ({
            mode: 'light',
            setMode: (mode: ThemeMode) => {
                set({ mode });
                // Apply theme to DOM
                if (typeof document !== 'undefined') {
                    if (mode === 'dark') {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                }
            },
            toggleMode: () => {
                const currentMode = get().mode;
                const newMode = currentMode === 'light' ? 'dark' : 'light';
                get().setMode(newMode);
            },
            initializeTheme: () => {
                if (typeof document !== 'undefined') {
                    const currentMode = get().mode;
                    if (currentMode === 'dark') {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                }
            }
        }),
        {
            name: 'theme-store',
        }
    )
)
