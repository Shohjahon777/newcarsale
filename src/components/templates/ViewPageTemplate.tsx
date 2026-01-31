/**
 * ViewPageTemplate
 * 
 * Reusable template for view-only detail pages.
 * Provides consistent layout, loading states, and action handling.
 */

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { apiClient } from '@/lib/api/client';
import { usePageParams } from '@/hooks/usePageParams';
import { Button, LoadingSpinner } from '@/components/ui';
import { ArrowLeft, Edit, Printer, Download, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

// ============================================================================
// Types
// ============================================================================

export interface ViewPageConfig<T> {
  /** Page title */
  title: string | ((data: T) => string);
  
  /** API path for fetching data */
  fetchPath: string;
  
  /** ID field name */
  idField?: string;
  
  /** Transform fetched data */
  transform?: (data: unknown) => T;
  
  /** Show edit button */
  showEdit?: boolean;
  
  /** Edit path (default: same path with /edit) */
  editPath?: string | ((data: T) => string);
  
  /** Show print button */
  showPrint?: boolean;
  
  /** Print handler */
  onPrint?: (data: T) => void;
  
  /** Show download/export button */
  showDownload?: boolean;
  
  /** Download handler */
  onDownload?: (data: T) => void;
  
  /** Back path */
  backPath?: string;
  
  /** Custom actions */
  actions?: Array<{
    id: string;
    label: string;
    icon?: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'danger';
    onClick: (data: T) => void;
  }>;
  
  /** Refetch interval in ms (0 to disable) */
  refetchInterval?: number;
}

export interface ViewPageTemplateProps<T> {
  /** View configuration */
  config: ViewPageConfig<T>;
  
  /** Content renderer */
  children: (data: T) => React.ReactNode;
  
  /** Custom header content */
  headerContent?: (data: T) => React.ReactNode;
  
  /** Sidebar content */
  sidebar?: (data: T) => React.ReactNode;
  
  /** Custom className */
  className?: string;
}

// ============================================================================
// Component
// ============================================================================

export function ViewPageTemplate<T>({
  config,
  children,
  headerContent,
  sidebar,
  className,
}: ViewPageTemplateProps<T>) {
  const router = useRouter();
  const { id } = usePageParams();
  const [showActionsMenu, setShowActionsMenu] = React.useState(false);
  
  const {
    title,
    fetchPath,
    idField = 'id',
    transform,
    showEdit = true,
    editPath,
    showPrint = false,
    onPrint,
    showDownload = false,
    onDownload,
    backPath,
    actions = [],
    refetchInterval = 0,
  } = config;

  // Fetch data
  const { 
    data, 
    isLoading, 
    isError, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['view-data', fetchPath, id],
    queryFn: async () => {
      const response = await apiClient.post<{ data: unknown[] }>(fetchPath, {
        filter: [{ field: idField, op: '=', value: id }],
        limit: 1,
      });
      
      const rawData = response.data?.[0];
      if (!rawData) {
        throw new Error('Запись не найдена');
      }
      
      return transform ? transform(rawData) : rawData as T;
    },
    enabled: !!id,
    refetchInterval: refetchInterval || false,
  });

  // Handle back navigation
  const handleBack = () => {
    if (backPath) {
      router.push(backPath);
    } else {
      router.back();
    }
  };

  // Handle edit
  const handleEdit = () => {
    if (!data) return;
    
    if (typeof editPath === 'function') {
      router.push(editPath(data));
    } else if (editPath) {
      router.push(editPath);
    } else {
      // Default: append /edit to current path
      const currentPath = window.location.pathname;
      router.push(`${currentPath}/edit`);
    }
  };

  // Handle print
  const handlePrint = () => {
    if (data && onPrint) {
      onPrint(data);
    } else {
      window.print();
    }
  };

  // Handle download
  const handleDownload = () => {
    if (data && onDownload) {
      onDownload(data);
    }
  };

  // Resolve title
  const pageTitle = data 
    ? (typeof title === 'function' ? title(data) : title)
    : 'Загрузка...';

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <p className="text-red-500">
          Ошибка: {(error as Error).message}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleBack}>
            Назад
          </Button>
          <Button onClick={() => refetch()}>
            Повторить
          </Button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col h-full', className)}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Назад
          </Button>
          
          <h1 className="text-xl font-semibold">{pageTitle}</h1>
        </div>
        
        <div className="flex items-center gap-2">
          {headerContent?.(data)}
          
          {showPrint && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrint}
              className="gap-2"
            >
              <Printer className="h-4 w-4" />
              <span className="hidden sm:inline">Печать</span>
            </Button>
          )}
          
          {showDownload && onDownload && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Скачать</span>
            </Button>
          )}
          
          {showEdit && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
              className="gap-2"
            >
              <Edit className="h-4 w-4" />
              Редактировать
            </Button>
          )}
          
          {actions.length > 0 && (
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowActionsMenu(!showActionsMenu)}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
              
              {showActionsMenu && (
                <div className="absolute right-0 mt-1 py-1 min-w-40 bg-popover border border-border rounded-md shadow-lg z-10">
                  {actions.map(action => (
                    <button
                      key={action.id}
                      onClick={() => {
                        setShowActionsMenu(false);
                        action.onClick(data);
                      }}
                      className={cn(
                        'w-full flex items-center gap-2 px-3 py-2 text-sm text-left',
                        'hover:bg-accent transition-colors',
                        action.variant === 'danger' && 'text-red-500'
                      )}
                    >
                      {action.icon}
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className={cn(
        'flex-1 overflow-auto',
        sidebar ? 'flex' : ''
      )}>
        {/* Main content */}
        <div className={cn(
          'flex-1 p-6',
          sidebar && 'border-r border-border'
        )}>
          {children(data)}
        </div>
        
        {/* Sidebar */}
        {sidebar && (
          <div className="w-80 p-6 shrink-0">
            {sidebar(data)}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ============================================================================
// Field Display Helpers
// ============================================================================

interface ViewFieldProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

export const ViewField: React.FC<ViewFieldProps> = ({
  label,
  value,
  className,
}) => (
  <div className={cn('space-y-1', className)}>
    <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
      {label}
    </dt>
    <dd className="text-sm">{value || '—'}</dd>
  </div>
);

interface ViewGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

export const ViewGrid: React.FC<ViewGridProps> = ({
  children,
  columns = 2,
  className,
}) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <dl className={cn('grid gap-4', gridCols[columns], className)}>
      {children}
    </dl>
  );
};

interface ViewSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ViewSection: React.FC<ViewSectionProps> = ({
  title,
  children,
  className,
}) => (
  <div className={cn('space-y-4', className)}>
    <h2 className="text-lg font-semibold border-b border-border pb-2">
      {title}
    </h2>
    {children}
  </div>
);

interface ViewCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const ViewCard: React.FC<ViewCardProps> = ({
  title,
  children,
  className,
}) => (
  <div className={cn(
    'bg-card border border-border rounded-lg',
    className
  )}>
    {title && (
      <div className="px-4 py-3 border-b border-border">
        <h3 className="font-medium">{title}</h3>
      </div>
    )}
    <div className="p-4">
      {children}
    </div>
  </div>
);
