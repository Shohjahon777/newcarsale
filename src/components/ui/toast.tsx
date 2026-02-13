/**
 * Toast Notification System
 *
 * Simple toast notifications using a global store + portal.
 */

'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

// ============================================================================
// Toast Store (simple global state)
// ============================================================================

type ToastListener = () => void;

let toasts: Toast[] = [];
const listeners = new Set<ToastListener>();

function emitChange() {
  listeners.forEach(l => l());
}

function addToast(message: string, variant: ToastVariant = 'info', duration = 4000) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  toasts = [...toasts, { id, message, variant, duration }];
  emitChange();

  if (duration > 0) {
    setTimeout(() => {
      removeToast(id);
    }, duration);
  }
}

function removeToast(id: string) {
  toasts = toasts.filter(t => t.id !== id);
  emitChange();
}

function useToastStore() {
  const [, forceUpdate] = React.useState(0);

  React.useEffect(() => {
    const listener = () => forceUpdate(c => c + 1);
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }, []);

  return toasts;
}

// ============================================================================
// Public API
// ============================================================================

export const toast = {
  success: (message: string) => addToast(message, 'success'),
  error: (message: string) => addToast(message, 'error', 6000),
  warning: (message: string) => addToast(message, 'warning'),
  info: (message: string) => addToast(message, 'info'),
  dismiss: (id: string) => removeToast(id),
};

// ============================================================================
// Icon Map
// ============================================================================

const icons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle className="h-4 w-4 text-green-400" />,
  error: <XCircle className="h-4 w-4 text-red-400" />,
  warning: <AlertTriangle className="h-4 w-4 text-yellow-400" />,
  info: <Info className="h-4 w-4 text-blue-400" />,
};

const bgColors: Record<ToastVariant, string> = {
  success: 'border-green-500/30 bg-green-500/10',
  error: 'border-red-500/30 bg-red-500/10',
  warning: 'border-yellow-500/30 bg-yellow-500/10',
  info: 'border-blue-500/30 bg-blue-500/10',
};

// ============================================================================
// ToastContainer (Portal)
// ============================================================================

export function ToastContainer() {
  const currentToasts = useToastStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence mode="popLayout">
        {currentToasts.map(t => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'pointer-events-auto flex items-start gap-3 p-3 rounded-xl border shadow-lg backdrop-blur-xl',
              bgColors[t.variant]
            )}
          >
            <span className="flex-shrink-0 mt-0.5">{icons[t.variant]}</span>
            <p className="text-sm text-foreground flex-1">{t.message}</p>
            <button
              onClick={() => removeToast(t.id)}
              className="flex-shrink-0 p-0.5 rounded hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}
