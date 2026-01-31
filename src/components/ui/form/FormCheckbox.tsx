/**
 * FormCheckbox
 * 
 * Checkbox input component.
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
import { Check, Minus } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface FormCheckboxProps {
  /** Field name (required) */
  name: string;
  
  /** Label text */
  label?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Checkbox size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Indeterminate state */
  indeterminate?: boolean;
  
  /** Custom className */
  className?: string;
}

// ============================================================================
// Component
// ============================================================================

export const FormCheckbox: React.FC<FormCheckboxProps> = ({
  name,
  label,
  description,
  size = 'md',
  disabled,
  indeterminate,
  className,
}) => {
  const { control, setValue, watch } = useFormContext();
  const value = watch(name);

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-3.5 w-3.5',
    lg: 'h-4 w-4',
  };

  const handleClick = () => {
    if (disabled) return;
    setValue(name, !value, { shouldValidate: true });
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ fieldState }) => (
        <FormItem>
          <div className={cn('flex items-start gap-3', className)}>
            <FormControl>
              <button
                type="button"
                role="checkbox"
                aria-checked={indeterminate ? 'mixed' : value}
                disabled={disabled}
                onClick={handleClick}
                className={cn(
                  'shrink-0 rounded border border-input',
                  'ring-offset-background',
                  'focus-visible:outline-none focus-visible:ring-2',
                  'focus-visible:ring-ring focus-visible:ring-offset-2',
                  'disabled:cursor-not-allowed disabled:opacity-50',
                  'transition-all duration-200',
                  sizeClasses[size],
                  (value || indeterminate) && 'bg-primary border-primary',
                  fieldState.error && 'border-red-500'
                )}
              >
                {indeterminate ? (
                  <Minus className={cn('text-primary-foreground m-auto', iconSizes[size])} />
                ) : value ? (
                  <Check className={cn('text-primary-foreground m-auto', iconSizes[size])} />
                ) : null}
              </button>
            </FormControl>
            
            <div className="space-y-1">
              {label && (
                <FormLabel className="cursor-pointer" onClick={handleClick}>
                  {label}
                </FormLabel>
              )}
              {description && <FormDescription>{description}</FormDescription>}
              <FormMessage />
            </div>
          </div>
        </FormItem>
      )}
    />
  );
};
