/**
 * FormLookup
 * 
 * Autocomplete/typeahead input that fetches from API.
 * Equivalent to Biruni's b-input with lookup functionality.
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
import { useLookup, LookupItem, UseLookupOptions } from '@/hooks/useLookup';
import { Search, X, Loader2, ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// ============================================================================
// Types
// ============================================================================

export interface FormLookupProps<T extends LookupItem = LookupItem> 
  extends Omit<UseLookupOptions<T>, 'initialValue'> {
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
  
  /** Allow clearing selection */
  clearable?: boolean;
  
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
  
  /** Show code alongside name */
  showCode?: boolean;
  
  /** Render custom option */
  renderOption?: (item: T, isSelected: boolean) => React.ReactNode;
  
  /** Render custom selected value */
  renderValue?: (item: T) => React.ReactNode;
  
  /** On selection change callback */
  onSelect?: (item: T | null) => void;
}

// ============================================================================
// Component
// ============================================================================

export function FormLookup<T extends LookupItem = LookupItem>({
  name,
  label,
  placeholder = 'Search...',
  description,
  required,
  clearable = true,
  inputSize = 'md',
  horizontal,
  disabled,
  className,
  maxHeight = 280,
  showCode = false,
  renderOption,
  renderValue,
  onSelect,
  queryPath,
  ...lookupOptions
}: FormLookupProps<T>) {
  const { control, setValue, watch } = useFormContext();
  const currentValue = watch(name);
  
  // Initialize lookup with current form value
  const initialItem = React.useMemo(() => {
    if (!currentValue) return undefined;
    // If value is an object (T), use it directly
    if (typeof currentValue === 'object' && currentValue !== null) {
      return currentValue as T;
    }
    return undefined;
  }, [currentValue]);

  const lookup = useLookup<T>({
    queryPath,
    initialValue: initialItem,
    ...lookupOptions,
  });

  const {
    isOpen,
    searchValue,
    selectedItem,
    options,
    highlightedIndex,
    isLoading,
    setSearchValue,
    open,
    close,
    select,
    clear,
    inputRef,
    listRef,
    displayValue,
    hasValue,
  } = lookup;

  const sizeClasses = {
    sm: 'h-8 text-xs px-2',
    md: 'h-9 text-sm px-3',
    lg: 'h-10 text-base px-4',
  };

  // Sync selection to form
  React.useEffect(() => {
    if (selectedItem) {
      setValue(name, selectedItem, { shouldValidate: true });
      onSelect?.(selectedItem);
    }
  }, [selectedItem, name, setValue, onSelect]);

  // Handle clear
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    clear();
    setValue(name, null, { shouldValidate: true });
    onSelect?.(null);
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    if (!isOpen) {
      open();
    }
  };

  // Handle focus
  const handleFocus = () => {
    if (!isOpen) {
      open();
    }
  };

  // Handle item selection
  const handleSelect = (item: T) => {
    select(item);
    close();
  };

  // Default option renderer
  const defaultRenderOption = (item: T, isSelected: boolean) => (
    <div className="flex items-center justify-between w-full">
      <div className="flex flex-col">
        <span className="font-medium">{item.name}</span>
        {showCode && item.code && (
          <span className="text-xs text-muted-foreground">{item.code}</span>
        )}
      </div>
      {isSelected && <Check className="h-4 w-4 text-primary shrink-0" />}
    </div>
  );

  // Default value renderer
  const defaultRenderValue = (item: T) => (
    <span className="truncate">
      {showCode && item.code ? `${item.code} - ${item.name}` : item.name}
    </span>
  );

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
          <div className="flex-1 relative">
            <FormControl>
              <div className="relative">
                {/* Main input container */}
                <div
                  className={cn(
                    'flex items-center w-full rounded-md border',
                    'border-input bg-background',
                    'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                    disabled && 'cursor-not-allowed opacity-50',
                    fieldState.error && 'border-red-500',
                    className
                  )}
                >
                  {/* Search icon */}
                  <div className="pl-3 text-muted-foreground">
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Search className="h-4 w-4" />
                    )}
                  </div>
                  
                  {/* Input or selected value */}
                  {isOpen || !hasValue ? (
                    <input
                      ref={inputRef as React.RefObject<HTMLInputElement>}
                      type="text"
                      disabled={disabled}
                      placeholder={hasValue ? displayValue : placeholder}
                      value={searchValue}
                      onChange={handleInputChange}
                      onFocus={handleFocus}
                      className={cn(
                        'flex-1 bg-transparent border-0 outline-none',
                        'placeholder:text-muted-foreground',
                        sizeClasses[inputSize]
                      )}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={open}
                      disabled={disabled}
                      className={cn(
                        'flex-1 text-left bg-transparent border-0 outline-none',
                        sizeClasses[inputSize]
                      )}
                    >
                      {selectedItem 
                        ? (renderValue ? renderValue(selectedItem) : defaultRenderValue(selectedItem))
                        : <span className="text-muted-foreground">{placeholder}</span>
                      }
                    </button>
                  )}
                  
                  {/* Action buttons */}
                  <div className="flex items-center gap-1 pr-2">
                    {clearable && hasValue && !disabled && (
                      <button
                        type="button"
                        onClick={handleClear}
                        className="p-1 hover:bg-accent rounded transition-colors"
                        tabIndex={-1}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => isOpen ? close() : open()}
                      disabled={disabled}
                      className="p-1"
                      tabIndex={-1}
                    >
                      <ChevronDown 
                        className={cn(
                          'h-4 w-4 transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )} 
                      />
                    </button>
                  </div>
                </div>
                
                {/* Dropdown */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      ref={listRef as React.RefObject<HTMLDivElement>}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className={cn(
                        'absolute z-50 w-full mt-1 py-1',
                        'bg-popover border border-border rounded-md shadow-lg'
                      )}
                    >
                      <div 
                        className="overflow-auto"
                        style={{ maxHeight }}
                      >
                        {isLoading ? (
                          <div className="flex items-center justify-center py-6">
                            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                          </div>
                        ) : options.length === 0 ? (
                          <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                            {searchValue 
                              ? 'No results found' 
                              : 'Start typing to search...'}
                          </div>
                        ) : (
                          options.map((item, index) => {
                            const isSelected = selectedItem?.id === item.id;
                            const isHighlighted = index === highlightedIndex;
                            
                            return (
                              <button
                                key={item.id}
                                type="button"
                                data-lookup-item
                                onClick={() => handleSelect(item)}
                                className={cn(
                                  'w-full text-left px-3 py-2 text-sm',
                                  'transition-colors duration-150',
                                  'hover:bg-accent',
                                  isSelected && 'bg-primary/10',
                                  isHighlighted && 'bg-accent'
                                )}
                              >
                                {renderOption 
                                  ? renderOption(item, isSelected)
                                  : defaultRenderOption(item, isSelected)
                                }
                              </button>
                            );
                          })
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
}
