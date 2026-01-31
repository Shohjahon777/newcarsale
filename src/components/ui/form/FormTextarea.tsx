/**
 * FormTextarea
 * 
 * Multi-line text input component.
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

export interface FormTextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'name' | 'value' | 'onChange'
> {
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
  
  /** Number of rows */
  rows?: number;
  
  /** Auto-resize based on content */
  autoResize?: boolean;
  
  /** Maximum rows for auto-resize */
  maxRows?: number;
  
  /** Show character count */
  showCount?: boolean;
  
  /** Maximum characters */
  maxLength?: number;
  
  /** Horizontal layout */
  horizontal?: boolean;
}

// ============================================================================
// Component
// ============================================================================

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  (
    {
      name,
      label,
      placeholder,
      description,
      required,
      rows = 3,
      autoResize = false,
      maxRows = 10,
      showCount = false,
      maxLength,
      horizontal,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const { control, watch } = useFormContext();
    const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
    
    const value = watch(name) || '';
    const charCount = value.length;

    // Auto-resize logic
    React.useEffect(() => {
      if (!autoResize || !textareaRef.current) return;
      
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20;
      const maxHeight = lineHeight * maxRows;
      const scrollHeight = textarea.scrollHeight;
      
      textarea.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }, [value, autoResize, maxRows]);

    // Combine refs
    const setRefs = React.useCallback((node: HTMLTextAreaElement | null) => {
      textareaRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }, [ref]);

    return (
      <FormField
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <FormItem horizontal={horizontal}>
            {label && (
              <FormLabel required={required} className={horizontal ? 'min-w-32' : ''}>
                {label}
              </FormLabel>
            )}
            <div className="flex-1">
              <FormControl>
                <div className="relative">
                  <textarea
                    {...field}
                    {...props}
                    ref={setRefs}
                    rows={rows}
                    disabled={disabled}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    value={field.value ?? ''}
                    className={cn(
                      'flex w-full rounded-md border border-input bg-background',
                      'px-3 py-2 text-sm',
                      'ring-offset-background',
                      'placeholder:text-muted-foreground',
                      'focus-visible:outline-none focus-visible:ring-2',
                      'focus-visible:ring-ring focus-visible:ring-offset-2',
                      'disabled:cursor-not-allowed disabled:opacity-50',
                      'transition-colors duration-200',
                      'resize-none',
                      autoResize && 'overflow-hidden',
                      fieldState.error && 'border-red-500 focus-visible:ring-red-500',
                      className
                    )}
                  />
                  
                  {showCount && (
                    <div className={cn(
                      'absolute bottom-2 right-2 text-xs text-muted-foreground',
                      maxLength && charCount >= maxLength && 'text-red-500'
                    )}>
                      {charCount}{maxLength && `/${maxLength}`}
                    </div>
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
  }
);

FormTextarea.displayName = 'FormTextarea';
