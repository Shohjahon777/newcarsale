/**
 * FormPageTemplate
 * 
 * Reusable template for create/edit form pages.
 * Provides consistent layout, loading states, and form handling.
 */

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider, UseFormReturn, DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { apiClient } from '@/lib/api/client';
import { useFormMode } from '@/hooks/usePageParams';
import { Button, LoadingSpinner } from '@/components/ui';
import { ArrowLeft, Save, Loader2, X, Check } from 'lucide-react';
import { motion } from 'framer-motion';

// ============================================================================
// Types
// ============================================================================

export interface FormPageConfig<T extends z.ZodType> {
  /** Form title */
  title: string | ((mode: 'create' | 'edit' | 'view' | 'duplicate') => string);
  
  /** API path for fetching data */
  fetchPath?: string;
  
  /** API path for saving data */
  savePath: string;
  
  /** Zod validation schema */
  schema: T;
  
  /** Default values for new records */
  defaultValues: DefaultValues<z.infer<T>>;
  
  /** Transform fetched data before setting form values */
  transformFetch?: (data: unknown) => Partial<z.infer<T>>;
  
  /** Transform form data before saving */
  transformSave?: (data: z.infer<T>) => unknown;
  
  /** ID field name */
  idField?: string;
  
  /** Success redirect path */
  successRedirect?: string | ((result: unknown) => string);
  
  /** Show back button */
  showBackButton?: boolean;
  
  /** Back button path */
  backPath?: string;
  
  /** Permission required */
  permission?: string;
  
  /** Custom actions */
  actions?: Array<{
    id: string;
    label: string;
    variant?: 'primary' | 'secondary' | 'danger';
    onClick: (data: z.infer<T>) => Promise<void>;
    visible?: (mode: 'create' | 'edit' | 'view' | 'duplicate') => boolean;
  }>;
}

export interface FormPageTemplateProps<T extends z.ZodType> {
  /** Form configuration */
  config: FormPageConfig<T>;
  
  /** Form content renderer */
  children: (form: UseFormReturn<z.infer<T>>, mode: 'create' | 'edit' | 'view' | 'duplicate') => React.ReactNode;
  
  /** Custom header content */
  headerContent?: React.ReactNode;
  
  /** Custom footer content */
  footerContent?: React.ReactNode;
  
  /** Custom className */
  className?: string;
}

// ============================================================================
// Component
// ============================================================================

export function FormPageTemplate<T extends z.ZodType>({
  config,
  children,
  headerContent,
  footerContent,
  className,
}: FormPageTemplateProps<T>) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mode, isCreate, isView, id, title: modeTitle } = useFormMode();
  
  const {
    title,
    fetchPath,
    savePath,
    schema,
    defaultValues,
    transformFetch,
    transformSave,
    idField = 'id',
    successRedirect,
    showBackButton = true,
    backPath,
    actions = [],
  } = config;

  // Resolve title
  const pageTitle = typeof title === 'function' ? title(mode) : `${modeTitle} ${title}`;

  // Setup form
  const form = useForm<z.infer<T>>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onChange',
  });

  // Fetch existing data for edit mode
  const { isLoading: isFetching, data: fetchedData } = useQuery({
    queryKey: ['form-data', fetchPath, id],
    queryFn: async () => {
      if (!fetchPath || !id) return null;
      
      const response = await apiClient.post<{ data: unknown[] }>(fetchPath, {
        filter: [{ field: idField, op: '=', value: id }],
        limit: 1,
      });
      
      return response.data?.[0] || null;
    },
    enabled: !isCreate && !!fetchPath && !!id,
  });

  // Set form values when data is fetched
  React.useEffect(() => {
    if (fetchedData) {
      const transformed = transformFetch 
        ? transformFetch(fetchedData) 
        : fetchedData;
      
      form.reset(transformed as z.infer<T>);
    }
  }, [fetchedData, transformFetch, form]);

  // Save mutation
  const saveMutation = useMutation({
    mutationFn: async (data: z.infer<T>) => {
      const payload = transformSave ? transformSave(data) : data;
      
      // Determine if we're creating or updating
      const method = isCreate ? 'add' : 'save';
      
      return apiClient.post(savePath.replace('$list', `$${method}`), payload);
    },
    onSuccess: (result) => {
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ['form-data'] });
      queryClient.invalidateQueries({ queryKey: ['grid'] });
      
      // Redirect
      if (successRedirect) {
        const path = typeof successRedirect === 'function' 
          ? successRedirect(result) 
          : successRedirect;
        router.push(path);
      } else if (backPath) {
        router.push(backPath);
      } else {
        router.back();
      }
    },
  });

  // Handle form submit
  const handleSubmit = form.handleSubmit(async (data) => {
    await saveMutation.mutateAsync(data);
  });

  // Handle back navigation
  const handleBack = () => {
    if (backPath) {
      router.push(backPath);
    } else {
      router.back();
    }
  };

  // Loading state
  if (isFetching) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <FormProvider {...form}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn('flex flex-col h-full', className)}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Назад
              </Button>
            )}
            
            <h1 className="text-xl font-semibold tracking-tight">{pageTitle}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            {headerContent}
            
            {/* Custom actions */}
            {actions
              .filter(action => !action.visible || action.visible(mode))
              .map(action => (
                <Button
                  key={action.id}
                  variant={action.variant === 'danger' ? 'destructive' : 'secondary'}
                  size="sm"
                  onClick={() => action.onClick(form.getValues())}
                >
                  {action.label}
                </Button>
              ))
            }
            
            {!isView && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBack}
                  className="gap-2"
                >
                  <X className="h-4 w-4" />
                  Отмена
                </Button>
                
                <Button
                  size="sm"
                  onClick={handleSubmit}
                  disabled={saveMutation.isPending || !form.formState.isValid}
                  className="gap-2"
                >
                  {saveMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Сохранить
                </Button>
              </>
            )}
          </div>
        </div>
        
        {/* Form content */}
        <form 
          onSubmit={handleSubmit}
          className="flex-1 overflow-auto p-6"
        >
          {children(form, mode)}
        </form>
        
        {/* Footer */}
        {footerContent && (
          <div className="px-6 py-4 border-t border-border/40">
            {footerContent}
          </div>
        )}
        
        {/* Error display */}
        {saveMutation.isError && (
          <div className="px-6 py-3 bg-red-500/10 border-t border-red-500/20">
            <p className="text-sm text-red-500">
              Ошибка сохранения: {(saveMutation.error as Error).message}
            </p>
          </div>
        )}
      </motion.div>
    </FormProvider>
  );
}

// ============================================================================
// Card Layout Helper
// ============================================================================

interface FormCardProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

export const FormCard: React.FC<FormCardProps> = ({
  title,
  description,
  children,
  className,
  collapsible = false,
  defaultCollapsed = false,
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);

  return (
    <div className={cn(
      'bg-card/70 backdrop-blur-xl border border-border/40 rounded-2xl',
      className
    )}>
      {(title || description) && (
        <div 
          className={cn(
            'px-4 py-3 border-b border-border/40',
            collapsible && 'cursor-pointer hover:bg-accent/30'
          )}
          onClick={() => collapsible && setIsCollapsed(!isCollapsed)}
        >
          <div className="flex items-center justify-between">
            <div>
              {title && <h3 className="font-medium">{title}</h3>}
              {description && (
                <p className="text-sm text-muted-foreground mt-0.5">
                  {description}
                </p>
              )}
            </div>
            {collapsible && (
              <motion.div
                animate={{ rotate: isCollapsed ? -90 : 0 }}
                className="text-muted-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.div>
            )}
          </div>
        </div>
      )}
      
      {!isCollapsed && (
        <div className="p-4">
          {children}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// Grid Layout Helper
// ============================================================================

interface FormGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

export const FormGrid: React.FC<FormGridProps> = ({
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
    <div className={cn('grid gap-4', gridCols[columns], className)}>
      {children}
    </div>
  );
};

// ============================================================================
// Section Helper
// ============================================================================

interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  className,
}) => (
  <div className={cn('space-y-4', className)}>
    <h2 className="text-lg font-semibold tracking-tight border-b border-border/40 pb-2">
      {title}
    </h2>
    {children}
  </div>
);
