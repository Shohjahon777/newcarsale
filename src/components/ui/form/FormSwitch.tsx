/**
 * FormSwitch
 * 
 * Toggle switch component.
 */

'use client';

import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/utils';
import { 
  FormField, 
  FormItem, 
  FormLabel, 
  FormControl, 
  FormMessage,
  FormDescription,
} from './FormField';

// ============================================================================
// Types
// ============================================================================

export interface FormSwitchProps {
  /** Field name (required) */
  name: string;
  
  /** Label text */
  label?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Switch size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom className */
  className?: string;
  
  /** Active label */
  activeLabel?: string;
  
  /** Inactive label */
  inactiveLabel?: string;
}

// ============================================================================
// Component
// ============================================================================

export const FormSwitch: React.FC<FormSwitchProps> = ({
  name,
  label,
  description,
  size = 'md',
  disabled,
  className,
  activeLabel,
  inactiveLabel,
}) => {
  const { control, setValue, watch } = useFormContext();
  const value = watch(name);

  const trackSizes = {
    sm: 'h-5 w-9',
    md: 'h-6 w-11',
    lg: 'h-7 w-14',
  };

  const thumbSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const translateX = {
    sm: 'translate-x-4',
    md: 'translate-x-5',
    lg: 'translate-x-7',
  };

  const handleToggle = () => {
    if (disabled) return;
    setValue(name, !value, { shouldValidate: true });
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ fieldState }) => (
        <FormItem>
          <div className={cn('flex items-center gap-3', className)}>
            {inactiveLabel && (
              <span className={cn(
                'text-sm',
                !value ? 'font-medium' : 'text-muted-foreground'
              )}>
                {inactiveLabel}
              </span>
            )}
            
            <FormControl>
              <button
                type="button"
                role="switch"
                aria-checked={value}
                disabled={disabled}
                onClick={handleToggle}
                className={cn(
                  'relative inline-flex shrink-0 rounded-full',
                  'border-2 border-transparent',
                  'ring-offset-background',
                  'focus-visible:outline-none focus-visible:ring-2',
                  'focus-visible:ring-ring focus-visible:ring-offset-2',
                  'disabled:cursor-not-allowed disabled:opacity-50',
                  'transition-colors duration-200',
                  trackSizes[size],
                  value ? 'bg-primary' : 'bg-input',
                  fieldState.error && 'ring-2 ring-red-500'
                )}
              >
                <span
                  className={cn(
                    'pointer-events-none inline-block rounded-full',
                    'bg-background shadow-lg ring-0',
                    'transition-transform duration-200',
                    thumbSizes[size],
                    value ? translateX[size] : 'translate-x-0'
                  )}
                />
              </button>
            </FormControl>
            
            {activeLabel && (
              <span className={cn(
                'text-sm',
                value ? 'font-medium' : 'text-muted-foreground'
              )}>
                {activeLabel}
              </span>
            )}
            
            {label && (
              <div className="space-y-1">
                <FormLabel className="cursor-pointer" onClick={handleToggle}>
                  {label}
                </FormLabel>
                {description && <FormDescription>{description}</FormDescription>}
              </div>
            )}
          </div>
          
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
