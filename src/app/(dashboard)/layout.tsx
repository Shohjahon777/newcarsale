"use client";

import { type ReactNode, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import ResponsiveNav from "@/components/layout/ResponsiveNav";
import { Header } from "@/components/layout/Header";
import { ToastContainer } from "@/components/ui/toast";
import { useRequireAuth } from "@/contexts/AuthContext";
import { useThemeStore } from "@/stores/theme";
import { useCustomizationStore } from "@/stores/customization";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isLoading } = useRequireAuth();
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  const pathname = usePathname();
  const hasBackground = useCustomizationStore((s) => !!s.backgroundImage);
  const contentRef = useRef<HTMLDivElement>(null);

  // Scroll to top on route change
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [pathname]);

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-950' : 'bg-gray-50/80'}`}>
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Loader2 size={48} className="text-blue-500" />
          </motion.div>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Загрузка...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex h-screen w-screen overflow-hidden", hasBackground && "app-background")}>
      {/* Sidebar */}
      <div className="h-full flex-shrink-0">
        <ResponsiveNav />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-grow flex flex-col h-full overflow-hidden">
        {/* Header */}
        <Header />

        {/* Dynamic Content */}
        <div 
          className={cn(
            "flex-grow relative overflow-hidden",
            isDark ? "bg-gray-950" : "bg-gray-50/80"
          )}
        >
          <div 
            ref={contentRef}
            className={cn(
              "h-full overflow-auto scrollbar-hide p-4 sm:p-6",
              isDark ? "text-white" : "text-gray-800"
            )}
          >
            <main className="min-h-full max-w-[1600px] mx-auto">
              {children}
            </main>
          </div>
        </div>
      </div>

      {/* Toast notifications */}
      <ToastContainer />

      {/* Global styles for this layout */}
      <style jsx global>{`
        :root {
          color-scheme: light dark;
        }
        
        html, body {
          margin: 0;
          padding: 0;
          overflow: hidden;
          height: 100%;
          width: 100%;
        }
        
        body {
          background-color: ${isDark ? '#030712' : '#f8fafc'};
          color: ${isDark ? 'white' : '#1f2937'};
          transition: background-color 0.3s ease, color 0.3s ease;
        }
      `}</style>
    </div>
  );
}
