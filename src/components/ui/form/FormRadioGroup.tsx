/**
 * FormRadioGroup
 * 
 * Radio button group component.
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

export interface RadioOption {
  value: string | number;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface FormRadioGroupProps {
  /** Field name (required) */
  name: string;
  
  /** Options array */
  options: RadioOption[];
  
  /** Label text */
  label?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Layout direction */
  direction?: 'horizontal' | 'vertical';
  
  /** Radio size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom className */
  className?: string;
}

// ============================================================================
// Component
// ============================================================================

export const FormRadioGroup: React.FC<FormRadioGroupProps> = ({
  name,
  options,
  label,
  description,
  required,
  direction = 'vertical',
  size = 'md',
  disabled,
  className,
}) => {
  const { control, setValue, watch } = useFormContext();
  const value = watch(name);

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const dotSizes = {
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
    lg: 'h-3 w-3',
  };

  const handleSelect = (optionValue: string | number) => {
    if (disabled) return;
    setValue(name, optionValue, { shouldValidate: true });
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ fieldState }) => (
        <FormItem>
          {label && (
            <FormLabel required={required}>
              {label}
            </FormLabel>
          )}
          
          <FormControl>
            <div 
              role="radiogroup"
              className={cn(
                'flex gap-4',
                direction === 'vertical' && 'flex-col',
                className
              )}
            >
              {options.map((option) => {
                const isSelected = value === option.value;
                const isDisabled = disabled || option.disabled;
                
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isDisabled}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'flex items-start gap-3 text-left',
                      isDisabled && 'cursor-not-allowed opacity-50'
                    )}
                  >
                    <span
                      className={cn(
                        'shrink-0 rounded-full border border-input',
                        'ring-offset-background',
                        'focus-visible:outline-none focus-visible:ring-2',
                        'focus-visible:ring-ring focus-visible:ring-offset-2',
                        'transition-all duration-200',
                        'flex items-center justify-center',
                        sizeClasses[size],
                        isSelected && 'border-primary',
                        fieldState.error && 'border-red-500'
                      )}
                    >
                      {isSelected && (
                        <span 
                          className={cn(
                            'rounded-full bg-primary',
                            dotSizes[size]
                          )} 
                        />
                      )}
                    </span>
                    
                    <div className="space-y-0.5">
                      <span className="text-sm font-medium">
                        {option.label}
                      </span>
                      {option.description && (
                        <p className="text-xs text-muted-foreground">
                          {option.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </FormControl>
          
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
