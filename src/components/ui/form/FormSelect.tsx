/**
 * FormSelect
 * 
 * Select/dropdown component with validation integration.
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
import { ChevronDown, X, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// ============================================================================
// Types
// ============================================================================

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  group?: string;
}

export interface FormSelectProps {
  /** Field name (required) */
  name: string;
  
  /** Options array */
  options: SelectOption[];
  
  /** Label text */
  label?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Allow clearing selection */
  clearable?: boolean;
  
  /** Searchable/filterable */
  searchable?: boolean;
  
  /** Multiple selection */
  multiple?: boolean;
  
  /** Input size variant */
  inputSize?: 'sm' | 'md' | 'lg';
  
  /** Horizontal layout */
  horizontal?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom className */
  className?: string;
  
  /** Max height for dropdown */
  maxHeight?: number;
}

// ============================================================================
// Component
// ============================================================================

export const FormSelect: React.FC<FormSelectProps> = ({
  name,
  options,
  label,
  placeholder = 'Select...',
  description,
  required,
  clearable,
  searchable,
  multiple,
  inputSize = 'md',
  horizontal,
  disabled,
  className,
  maxHeight = 240,
}) => {
  const { control, setValue, watch } = useFormContext();
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  
  const value = watch(name);
  const selectedValues = multiple 
    ? (Array.isArray(value) ? value : []) 
    : (value !== undefined ? [value] : []);

  const sizeClasses = {
    sm: 'min-h-8 text-xs px-2',
    md: 'min-h-9 text-sm px-3',
    lg: 'min-h-10 text-base px-4',
  };

  // Filter options by search
  const filteredOptions = React.useMemo(() => {
    if (!searchQuery) return options;
    const query = searchQuery.toLowerCase();
    return options.filter(opt => 
      opt.label.toLowerCase().includes(query)
    );
  }, [options, searchQuery]);

  // Group options
  const groupedOptions = React.useMemo(() => {
    const groups: Record<string, SelectOption[]> = {};
    const ungrouped: SelectOption[] = [];
    
    filteredOptions.forEach(opt => {
      if (opt.group) {
        if (!groups[opt.group]) groups[opt.group] = [];
        groups[opt.group].push(opt);
      } else {
        ungrouped.push(opt);
      }
    });
    
    return { groups, ungrouped };
  }, [filteredOptions]);

  // Get display label
  const displayLabel = React.useMemo(() => {
    if (selectedValues.length === 0) return placeholder;
    if (multiple) {
      return selectedValues
        .map(v => options.find(o => o.value === v)?.label)
        .filter(Boolean)
        .join(', ');
    }
    return options.find(o => o.value === selectedValues[0])?.label || placeholder;
  }, [selectedValues, options, placeholder, multiple]);

  // Handle selection
  const handleSelect = (optionValue: string | number) => {
    if (multiple) {
      const newValues = selectedValues.includes(optionValue)
        ? selectedValues.filter(v => v !== optionValue)
        : [...selectedValues, optionValue];
      setValue(name, newValues, { shouldValidate: true });
    } else {
      setValue(name, optionValue, { shouldValidate: true });
      setIsOpen(false);
    }
    setSearchQuery('');
  };

  // Handle clear
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setValue(name, multiple ? [] : undefined, { shouldValidate: true });
  };

  // Close on click outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus input when opened
  React.useEffect(() => {
    if (isOpen && searchable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, searchable]);

  const renderOption = (option: SelectOption) => {
    const isSelected = selectedValues.includes(option.value);
    
    return (
      <button
        key={option.value}
        type="button"
        disabled={option.disabled}
        onClick={() => handleSelect(option.value)}
        className={cn(
          'w-full flex items-center justify-between px-3 py-2 text-sm',
          'transition-colors duration-150',
          'hover:bg-accent',
          isSelected && 'bg-primary/10 text-primary',
          option.disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <span className="truncate">{option.label}</span>
        {isSelected && <Check className="h-4 w-4 shrink-0 ml-2" />}
      </button>
    );
  };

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
          <div className="flex-1" ref={containerRef}>
            <FormControl>
              <div className="relative">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setIsOpen(!isOpen)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-md border',
                    'border-input bg-background',
                    'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    'transition-colors duration-200',
                    sizeClasses[inputSize],
                    fieldState.error && 'border-red-500',
                    className
                  )}
                >
                  <span className={cn(
                    'truncate flex-1 text-left',
                    selectedValues.length === 0 && 'text-muted-foreground'
                  )}>
                    {displayLabel}
                  </span>
                  
                  <div className="flex items-center gap-1 ml-2">
                    {clearable && selectedValues.length > 0 && !disabled && (
                      <span
                        role="button"
                        tabIndex={-1}
                        onClick={handleClear}
                        className="p-1 hover:bg-accent rounded"
                      >
                        <X className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <ChevronDown 
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )} 
                    />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className={cn(
                        'absolute z-50 w-full mt-1 py-1',
                        'bg-popover border border-border rounded-md shadow-lg'
                      )}
                    >
                      {searchable && (
                        <div className="px-2 pb-2">
                          <input
                            ref={inputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search..."
                            className={cn(
                              'w-full h-8 px-2 text-sm rounded-md',
                              'border border-input bg-background',
                              'focus:outline-none focus:ring-2 focus:ring-ring'
                            )}
                          />
                        </div>
                      )}
                      
                      <div 
                        className="overflow-auto"
                        style={{ maxHeight }}
                      >
                        {filteredOptions.length === 0 ? (
                          <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                            No options found
                          </div>
                        ) : (
                          <>
                            {groupedOptions.ungrouped.map(renderOption)}
                            
                            {Object.entries(groupedOptions.groups).map(([group, opts]) => (
                              <div key={group}>
                                <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground uppercase">
                                  {group}
                                </div>
                                {opts.map(renderOption)}
                              </div>
                            ))}
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
