/**
 * FormNumber
 * 
 * Number input with increment/decrement controls.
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
import { Plus, Minus } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface FormNumberProps {
  /** Field name (required) */
  name: string;
  
  /** Label text */
  label?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Minimum value */
  min?: number;
  
  /** Maximum value */
  max?: number;
  
  /** Step increment */
  step?: number;
  
  /** Show +/- buttons */
  showControls?: boolean;
  
  /** Input size variant */
  inputSize?: 'sm' | 'md' | 'lg';
  
  /** Horizontal layout */
  horizontal?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom className */
  className?: string;
  
  /** Format display value */
  format?: (value: number) => string;
  
  /** Parse input value */
  parse?: (value: string) => number;
  
  /** Prefix (e.g., "$") */
  prefix?: string;
  
  /** Suffix (e.g., "kg") */
  suffix?: string;
  
  /** Decimal places */
  decimals?: number;
  
  /** Use thousands separator */
  thousandsSeparator?: boolean;
}

// ============================================================================
// Helpers
// ============================================================================

function formatNumber(
  value: number | null | undefined,
  decimals?: number,
  thousandsSeparator?: boolean
): string {
  if (value === null || value === undefined || isNaN(value)) return '';
  
  let formatted = decimals !== undefined 
    ? value.toFixed(decimals) 
    : value.toString();
  
  if (thousandsSeparator) {
    const parts = formatted.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    formatted = parts.join('.');
  }
  
  return formatted;
}

function parseNumber(value: string): number | null {
  const cleaned = value.replace(/[^\d.-]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? null : parsed;
}

// ============================================================================
// Component
// ============================================================================

export const FormNumber: React.FC<FormNumberProps> = ({
  name,
  label,
  placeholder,
  description,
  required,
  min,
  max,
  step = 1,
  showControls = false,
  inputSize = 'md',
  horizontal,
  disabled,
  className,
  format,
  parse,
  prefix,
  suffix,
  decimals,
  thousandsSeparator = false,
}) => {
  const { control, setValue, watch } = useFormContext();
  const [inputValue, setInputValue] = React.useState('');
  const [isFocused, setIsFocused] = React.useState(false);
  
  const value = watch(name);

  const sizeClasses = {
    sm: 'h-8 text-xs px-2',
    md: 'h-9 text-sm px-3',
    lg: 'h-10 text-base px-4',
  };

  // Sync display value with form value
  React.useEffect(() => {
    if (!isFocused) {
      if (format) {
        setInputValue(format(value));
      } else {
        setInputValue(formatNumber(value, decimals, thousandsSeparator));
      }
    }
  }, [value, isFocused, format, decimals, thousandsSeparator]);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setInputValue(rawValue);
    
    const parsed = parse ? parse(rawValue) : parseNumber(rawValue);
    if (parsed !== null) {
      let clamped = parsed;
      if (min !== undefined) clamped = Math.max(clamped, min);
      if (max !== undefined) clamped = Math.min(clamped, max);
      setValue(name, clamped, { shouldValidate: true });
    }
  };

  // Handle blur
  const handleBlur = () => {
    setIsFocused(false);
    // Reformat value
    if (format) {
      setInputValue(format(value));
    } else {
      setInputValue(formatNumber(value, decimals, thousandsSeparator));
    }
  };

  // Handle focus
  const handleFocus = () => {
    setIsFocused(true);
    // Show raw number for editing
    if (value !== null && value !== undefined) {
      setInputValue(value.toString());
    }
  };

  // Increment/decrement
  const increment = () => {
    if (disabled) return;
    const current = value ?? min ?? 0;
    const next = current + step;
    const clamped = max !== undefined ? Math.min(next, max) : next;
    setValue(name, clamped, { shouldValidate: true });
  };

  const decrement = () => {
    if (disabled) return;
    const current = value ?? min ?? 0;
    const next = current - step;
    const clamped = min !== undefined ? Math.max(next, min) : next;
    setValue(name, clamped, { shouldValidate: true });
  };

  const canDecrement = min === undefined || (value ?? 0) > min;
  const canIncrement = max === undefined || (value ?? 0) < max;

  return (
    <FormField
      control={control}
      name={name}
      render={({ fieldState }) => (
        <FormItem horizontal={horizontal}>
          {label && (
            <FormLabel required={required} className={horizontal ? 'min-w-32' : ''}>
              {label}
            </FormLabel>
          )}
          <div className="flex-1">
            <FormControl>
              <div className={cn(
                'flex items-center rounded-md border border-input',
                'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                disabled && 'opacity-50 cursor-not-allowed',
                fieldState.error && 'border-red-500'
              )}>
                {showControls && (
                  <button
                    type="button"
                    onClick={decrement}
                    disabled={disabled || !canDecrement}
                    className={cn(
                      'flex items-center justify-center shrink-0',
                      'border-r border-input',
                      'hover:bg-accent disabled:opacity-50',
                      'transition-colors duration-150',
                      sizeClasses[inputSize].split(' ')[0],
                      'w-8'
                    )}
                    tabIndex={-1}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                )}
                
                {prefix && (
                  <span className="pl-3 text-muted-foreground text-sm">
                    {prefix}
                  </span>
                )}
                
                <input
                  type="text"
                  inputMode="decimal"
                  disabled={disabled}
                  placeholder={placeholder}
                  value={inputValue}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  className={cn(
                    'flex-1 w-full bg-transparent border-0 outline-none text-center',
                    sizeClasses[inputSize],
                    className
                  )}
                />
                
                {suffix && (
                  <span className="pr-3 text-muted-foreground text-sm">
                    {suffix}
                  </span>
                )}
                
                {showControls && (
                  <button
                    type="button"
                    onClick={increment}
                    disabled={disabled || !canIncrement}
                    className={cn(
                      'flex items-center justify-center shrink-0',
                      'border-l border-input',
                      'hover:bg-accent disabled:opacity-50',
                      'transition-colors duration-150',
                      sizeClasses[inputSize].split(' ')[0],
                      'w-8'
                    )}
                    tabIndex={-1}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                )}
              </div>
            </FormControl>
            
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  );
};
