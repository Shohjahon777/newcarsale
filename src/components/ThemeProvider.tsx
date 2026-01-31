'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/stores/theme';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const { initializeTheme } = useThemeStore();
    
    useEffect(() => {
        // Initialize theme on component mount
        initializeTheme();
    }, [initializeTheme]);
    
    return <>{children}</>;
}
