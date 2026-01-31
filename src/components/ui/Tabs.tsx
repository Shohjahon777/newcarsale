/**
 * Tabs
 * 
 * Reusable tabs component for organizing content.
 * Supports different variants, orientations, and controlled/uncontrolled modes.
 */

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

// ============================================================================
// Context
// ============================================================================

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
  variant: 'default' | 'pills' | 'underline' | 'bordered';
  orientation: 'horizontal' | 'vertical';
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error('Tab components must be used within Tabs');
  }
  return context;
};

// ============================================================================
// Types
// ============================================================================

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface TabsProps {
  /** Tab items */
  items?: TabItem[];
  
  /** Default active tab (uncontrolled) */
  defaultTab?: string;
  
  /** Active tab (controlled) */
  activeTab?: string;
  
  /** Tab change handler */
  onTabChange?: (tabId: string) => void;
  
  /** Tab visual style */
  variant?: 'default' | 'pills' | 'underline' | 'bordered';
  
  /** Tab orientation */
  orientation?: 'horizontal' | 'vertical';
  
  /** Tab size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Full width tabs */
  fullWidth?: boolean;
  
  /** Custom className */
  className?: string;
  
  /** Lazy load tab content */
  lazy?: boolean;
  
  /** Children (for custom tabs) */
  children?: React.ReactNode;
}

// ============================================================================
// Component
// ============================================================================

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultTab,
  activeTab: controlledActiveTab,
  onTabChange,
  variant = 'default',
  orientation = 'horizontal',
  size = 'md',
  fullWidth = false,
  className,
  lazy = false,
  children,
}) => {
  const [internalActiveTab, setInternalActiveTab] = React.useState(
    defaultTab || items?.[0]?.id || ''
  );

  const activeTab = controlledActiveTab ?? internalActiveTab;

  const setActiveTab = React.useCallback((id: string) => {
    if (controlledActiveTab === undefined) {
      setInternalActiveTab(id);
    }
    onTabChange?.(id);
  }, [controlledActiveTab, onTabChange]);

  // Track which tabs have been visited (for lazy loading)
  const [visitedTabs, setVisitedTabs] = React.useState<Set<string>>(
    new Set([activeTab])
  );

  React.useEffect(() => {
    if (lazy) {
      setVisitedTabs(prev => new Set([...prev, activeTab]));
    }
  }, [activeTab, lazy]);

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  // If items are provided, render standard tabs
  if (items && items.length > 0) {
    return (
      <TabsContext.Provider value={{ activeTab, setActiveTab, variant, orientation }}>
        <div 
          className={cn(
            orientation === 'vertical' && 'flex gap-4',
            className
          )}
        >
          {/* Tab list */}
          <TabList 
            items={items} 
            size={size} 
            fullWidth={fullWidth}
          />
          
          {/* Tab panels */}
          <div className={cn(
            'flex-1',
            orientation === 'horizontal' && 'mt-4'
          )}>
            {items.map((item) => {
              const isActive = activeTab === item.id;
              const shouldRender = lazy ? visitedTabs.has(item.id) : true;
              
              if (!shouldRender) return null;
              
              return (
                <TabPanel
                  key={item.id}
                  id={item.id}
                  isActive={isActive}
                >
                  {item.content}
                </TabPanel>
              );
            })}
          </div>
        </div>
      </TabsContext.Provider>
    );
  }

  // Custom children mode
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab, variant, orientation }}>
      <div className={cn(
        orientation === 'vertical' && 'flex gap-4',
        sizeClasses[size],
        className
      )}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

// ============================================================================
// TabList
// ============================================================================

interface TabListProps {
  items?: TabItem[];
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const TabList: React.FC<TabListProps> = ({
  items,
  size = 'md',
  fullWidth,
  className,
  children,
}) => {
  const { variant, orientation } = useTabs();

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const variantContainerClasses = {
    default: 'bg-muted p-1 rounded-lg',
    pills: 'gap-1',
    underline: 'border-b border-border',
    bordered: 'border border-border rounded-lg p-1',
  };

  return (
    <div
      role="tablist"
      className={cn(
        'flex',
        orientation === 'vertical' ? 'flex-col' : 'flex-row',
        fullWidth && 'w-full',
        variantContainerClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {items?.map((item) => (
        <Tab
          key={item.id}
          id={item.id}
          disabled={item.disabled}
          icon={item.icon}
          badge={item.badge}
          fullWidth={fullWidth}
        >
          {item.label}
        </Tab>
      ))}
      {children}
    </div>
  );
};

// ============================================================================
// Tab
// ============================================================================

interface TabProps {
  id: string;
  children: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

export const Tab: React.FC<TabProps> = ({
  id,
  children,
  disabled,
  icon,
  badge,
  fullWidth,
  className,
}) => {
  const { activeTab, setActiveTab, variant, orientation } = useTabs();
  const isActive = activeTab === id;

  const variantClasses = {
    default: cn(
      'px-3 py-1.5 rounded-md',
      isActive && 'bg-background shadow-sm',
      !isActive && !disabled && 'hover:bg-background/50'
    ),
    pills: cn(
      'px-4 py-2 rounded-full',
      isActive && 'bg-primary text-primary-foreground',
      !isActive && !disabled && 'hover:bg-accent'
    ),
    underline: cn(
      'px-4 py-2 relative',
      !isActive && !disabled && 'hover:text-foreground'
    ),
    bordered: cn(
      'px-3 py-1.5 rounded-md',
      isActive && 'bg-background shadow-sm',
      !isActive && !disabled && 'hover:bg-background/50'
    ),
  };

  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`panel-${id}`}
      disabled={disabled}
      onClick={() => setActiveTab(id)}
      className={cn(
        'relative inline-flex items-center justify-center gap-2',
        'font-medium transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-ring focus-visible:ring-offset-2',
        disabled && 'opacity-50 cursor-not-allowed',
        fullWidth && 'flex-1',
        !isActive && 'text-muted-foreground',
        variantClasses[variant],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
      {badge && <span className="shrink-0">{badge}</span>}
      
      {/* Underline indicator */}
      {variant === 'underline' && isActive && (
        <motion.div
          layoutId="tab-underline"
          className={cn(
            'absolute bg-primary',
            orientation === 'horizontal' 
              ? 'left-0 right-0 bottom-0 h-0.5' 
              : 'top-0 bottom-0 left-0 w-0.5'
          )}
        />
      )}
    </button>
  );
};

// ============================================================================
// TabPanel
// ============================================================================

interface TabPanelProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  isActive?: boolean;
}

export const TabPanel: React.FC<TabPanelProps> = ({
  id,
  children,
  className,
  isActive: providedIsActive,
}) => {
  const context = React.useContext(TabsContext);
  const isActive = providedIsActive ?? (context?.activeTab === id);

  if (!isActive) {
    return null;
  }

  return (
    <motion.div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className={cn('focus:outline-none', className)}
    >
      {children}
    </motion.div>
  );
};

// ============================================================================
// Exports
// ============================================================================

export { useTabs };
