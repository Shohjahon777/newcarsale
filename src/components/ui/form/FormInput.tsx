/**
 * FormInput
 * 
 * Text input component with validation integration.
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
import { X, Eye, EyeOff } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface FormInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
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
  
  /** Show clear button */
  clearable?: boolean;
  
  /** Icon on the left */
  leftIcon?: React.ReactNode;
  
  /** Icon on the right */
  rightIcon?: React.ReactNode;
  
  /** Input size variant */
  inputSize?: 'sm' | 'md' | 'lg';
  
  /** Horizontal layout */
  horizontal?: boolean;
  
  /** Show password toggle for password fields */
  showPasswordToggle?: boolean;
  
  /** Transform input value */
  transform?: {
    input?: (value: unknown) => string;
    output?: (e: React.ChangeEvent<HTMLInputElement>) => unknown;
  };
}

// ============================================================================
// Component
// ============================================================================

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      name,
      label,
      placeholder,
      description,
      required,
      clearable,
      leftIcon,
      rightIcon,
      inputSize = 'md',
      horizontal,
      showPasswordToggle,
      className,
      type = 'text',
      disabled,
      transform,
      ...props
    },
    ref
  ) => {
    const { control, setValue, watch } = useFormContext();
    const [showPassword, setShowPassword] = React.useState(false);
    
    const value = watch(name);

    const sizeClasses = {
      sm: 'h-8 text-xs px-2',
      md: 'h-9 text-sm px-3',
      lg: 'h-10 text-base px-4',
    };

    const inputType = type === 'password' && showPassword ? 'text' : type;

    const handleClear = () => {
      setValue(name, '', { shouldValidate: true });
    };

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
                  {leftIcon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      {leftIcon}
                    </div>
                  )}
                  
                  <input
                    {...field}
                    {...props}
                    ref={ref}
                    type={inputType}
                    disabled={disabled}
                    placeholder={placeholder}
                    value={transform?.input ? transform.input(field.value) : (field.value ?? '')}
                    onChange={(e) => {
                      if (transform?.output) {
                        field.onChange(transform.output(e));
                      } else {
                        field.onChange(e);
                      }
                    }}
                    className={cn(
                      'flex w-full rounded-md border border-input bg-background',
                      'ring-offset-background file:border-0 file:bg-transparent',
                      'file:text-sm file:font-medium',
                      'placeholder:text-muted-foreground',
                      'focus-visible:outline-none focus-visible:ring-2',
                      'focus-visible:ring-ring focus-visible:ring-offset-2',
                      'disabled:cursor-not-allowed disabled:opacity-50',
                      'transition-colors duration-200',
                      sizeClasses[inputSize],
                      leftIcon && 'pl-10',
                      (clearable || rightIcon || showPasswordToggle) && 'pr-10',
                      fieldState.error && 'border-red-500 focus-visible:ring-red-500',
                      className
                    )}
                  />
                  
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    {clearable && value && !disabled && (
                      <button
                        type="button"
                        onClick={handleClear}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                        tabIndex={-1}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                    
                    {showPasswordToggle && type === 'password' && (
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                        tabIndex={-1}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    )}
                    
                    {rightIcon && !clearable && !showPasswordToggle && rightIcon}
                  </div>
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

FormInput.displayName = 'FormInput';
