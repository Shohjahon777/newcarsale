/**
 * Modal
 * 
 * Reusable modal/dialog component with animations.
 * Supports different sizes, positions, and close behaviors.
 */

'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// ============================================================================
// Context
// ============================================================================

interface ModalContextValue {
  onClose: () => void;
}

const ModalContext = React.createContext<ModalContextValue | null>(null);

export const useModal = () => {
  const context = React.useContext(ModalContext);
  if (!context) {
    throw new Error('Modal components must be used within Modal');
  }
  return context;
};

// ============================================================================
// Types
// ============================================================================

export interface ModalProps {
  /** Whether modal is open */
  isOpen: boolean;
  
  /** Close handler */
  onClose: () => void;
  
  /** Modal content */
  children: React.ReactNode;
  
  /** Modal size */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Close on backdrop click */
  closeOnBackdrop?: boolean;
  
  /** Close on escape key */
  closeOnEscape?: boolean;
  
  /** Show close button */
  showCloseButton?: boolean;
  
  /** Center vertically */
  centered?: boolean;
  
  /** Custom className for content */
  className?: string;
  
  /** Prevent scroll on body when open */
  preventScroll?: boolean;
  
  /** Portal container (defaults to document.body) */
  container?: Element;
}

// ============================================================================
// Component
// ============================================================================

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  showCloseButton = true,
  centered = true,
  className,
  preventScroll = true,
  container,
}) => {
  const [mounted, setMounted] = React.useState(false);

  // Handle mounting for SSR
  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Handle escape key
  React.useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEscape, onClose]);

  // Prevent body scroll
  React.useEffect(() => {
    if (!preventScroll) return;
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, preventScroll]);

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && closeOnBackdrop) {
      onClose();
    }
  };

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]',
  };

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <ModalContext.Provider value={{ onClose }}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleBackdropClick}
            className={cn(
              'fixed inset-0 z-50',
              'bg-black/50 backdrop-blur-sm',
              centered ? 'flex items-center justify-center' : 'flex items-start justify-center pt-16'
            )}
          >
            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                'relative w-full mx-4',
                'bg-background/95 backdrop-blur-2xl border border-border/60 rounded-2xl shadow-2xl',
                'overflow-hidden',
                sizeClasses[size],
                className
              )}
            >
              {showCloseButton && (
                <button
                  type="button"
                  onClick={onClose}
                  className={cn(
                    'absolute top-3 right-3 z-10',
                    'p-1.5 rounded-lg',
                    'text-muted-foreground hover:text-foreground',
                    'hover:bg-accent/60 transition-colors'
                  )}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              
              {children}
            </motion.div>
          </motion.div>
        </ModalContext.Provider>
      )}
    </AnimatePresence>
  );

  return createPortal(
    modalContent,
    container || document.body
  );
};

// ============================================================================
// Sub-components
// ============================================================================

interface ModalHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({ 
  children, 
  className 
}) => (
  <div className={cn(
    'px-6 py-4 border-b border-border/40',
    className
  )}>
    {typeof children === 'string' ? (
      <h2 className="text-lg font-semibold tracking-tight">{children}</h2>
    ) : (
      children
    )}
  </div>
);

interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalBody: React.FC<ModalBodyProps> = ({ 
  children, 
  className 
}) => (
  <div className={cn(
    'px-6 py-4',
    'max-h-[calc(100vh-16rem)] overflow-y-auto',
    className
  )}>
    {children}
  </div>
);

interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({ 
  children, 
  className 
}) => (
  <div className={cn(
    'px-6 py-4 border-t border-border/40',
    'flex items-center justify-end gap-2',
    className
  )}>
    {children}
  </div>
);

// ============================================================================
// Confirm Modal
// ============================================================================

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger';
  isLoading?: boolean;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
  isLoading = false,
}) => {
  const [isConfirming, setIsConfirming] = React.useState(false);
  const isBusy = isLoading || isConfirming;

  const handleConfirm = async () => {
    setIsConfirming(true);
    try {
      await Promise.resolve(onConfirm());
      onClose();
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
      <ModalHeader>{title}</ModalHeader>
      <ModalBody>
        <p className="text-sm text-muted-foreground">{message}</p>
      </ModalBody>
      <ModalFooter>
        <button
          type="button"
          onClick={onClose}
          disabled={isBusy}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-xl',
            'border border-border/60 bg-background/80',
            'hover:bg-accent transition-colors',
            'disabled:opacity-50'
          )}
        >
          {cancelText}
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={isBusy}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-xl',
            'transition-colors',
            'disabled:opacity-50',
            variant === 'danger' 
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          )}
        >
          {isBusy ? 'Загрузка...' : confirmText}
        </button>
      </ModalFooter>
    </Modal>
  );
};

// ============================================================================
// Form Modal Hook
// ============================================================================

export interface UseFormModalOptions<T> {
  onSubmit: (data: T) => Promise<void>;
  onSuccess?: () => void;
}

export function useFormModal<T = unknown>(options?: UseFormModalOptions<T>) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<T | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const open = React.useCallback((item?: T) => {
    setEditingItem(item || null);
    setIsOpen(true);
  }, []);

  const close = React.useCallback(() => {
    setIsOpen(false);
    setEditingItem(null);
  }, []);

  const handleSubmit = React.useCallback(async (data: T) => {
    if (!options?.onSubmit) return;
    
    setIsSubmitting(true);
    try {
      await options.onSubmit(data);
      options.onSuccess?.();
      close();
    } finally {
      setIsSubmitting(false);
    }
  }, [options, close]);

  return {
    isOpen,
    editingItem,
    isSubmitting,
    isEditing: editingItem !== null,
    open,
    close,
    handleSubmit,
  };
}

// ============================================================================
// Export
// ============================================================================

export { Modal as default };
