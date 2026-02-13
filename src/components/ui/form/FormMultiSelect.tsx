/**
 * FormMultiSelect
 * 
 * Multi-select component with tags and search.
 * Equivalent to Biruni's b-input-multiple directive.
 * 
 * Usage:
 * ```tsx
 * <FormMultiSelect
 *   name="colors"
 *   label="Colors"
 *   queryPath="ap/colors"
 *   placeholder="Select colors..."
 * />
 * ```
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
import { X, Search, ChevronDown, Check, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// ============================================================================
// Types
// ============================================================================

export interface FormMultiSelectProps<T extends LookupItem = LookupItem>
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
  
  /** Maximum selections allowed */
  maxSelections?: number;
  
  /** Render custom option */
  renderOption?: (item: T, isSelected: boolean) => React.ReactNode;
  
  /** Render custom tag */
  renderTag?: (item: T) => React.ReactNode;
  
  /** On selection change callback */
  onSelectionChange?: (items: T[]) => void;
}

// ============================================================================
// Component
// ============================================================================

export function FormMultiSelect<T extends LookupItem = LookupItem>({
  name,
  label,
  placeholder = 'Select items...',
  description,
  required,
  inputSize = 'md',
  horizontal,
  disabled,
  className,
  maxHeight = 280,
  showCode = false,
  maxSelections,
  renderOption,
  renderTag,
  onSelectionChange,
  queryPath,
  ...lookupOptions
}: FormMultiSelectProps<T>) {
  const { control, setValue, watch } = useFormContext();
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  
  // Get current selected items from form
  const selectedItems: T[] = watch(name) || [];
  
  // Use lookup hook for fetching options
  const lookup = useLookup<T>({
    queryPath,
    ...lookupOptions,
  });

  const {
    options,
    isLoading,
    setSearchValue: setLookupSearch,
  } = lookup;

  // Sync search value to lookup
  React.useEffect(() => {
    setLookupSearch(searchValue);
  }, [searchValue, setLookupSearch]);

  const sizeClasses = {
    sm: 'min-h-[32px] text-xs',
    md: 'min-h-[36px] text-sm',
    lg: 'min-h-[40px] text-base',
  };

  // Check if an item is selected
  const isItemSelected = (item: T) => {
    return selectedItems.some(selected => selected.id === item.id);
  };

  // Handle item selection
  const handleSelect = (item: T) => {
    if (disabled) return;
    
    const alreadySelected = isItemSelected(item);
    
    let newSelection: T[];
    if (alreadySelected) {
      // Remove from selection
      newSelection = selectedItems.filter(selected => selected.id !== item.id);
    } else {
      // Add to selection (check max)
      if (maxSelections && selectedItems.length >= maxSelections) {
        return;
      }
      newSelection = [...selectedItems, item];
    }
    
    setValue(name, newSelection, { shouldValidate: true });
    onSelectionChange?.(newSelection);
    setSearchValue('');
  };

  // Handle remove tag
  const handleRemove = (item: T, e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    
    const newSelection = selectedItems.filter(selected => selected.id !== item.id);
    setValue(name, newSelection, { shouldValidate: true });
    onSelectionChange?.(newSelection);
  };

  // Clear all
  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    
    setValue(name, [], { shouldValidate: true });
    onSelectionChange?.([]);
  };

  // Handle container click
  const handleContainerClick = () => {
    if (disabled) return;
    setIsOpen(true);
    inputRef.current?.focus();
  };

  // Close on click outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter options to exclude already selected
  const filteredOptions = options.filter(item => !isItemSelected(item));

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

  // Default tag renderer
  const defaultRenderTag = (item: T) => (
    <span className="truncate max-w-[150px]">
      {showCode && item.code ? `${item.code}` : item.name}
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
          <div className="flex-1 relative" ref={containerRef}>
            <FormControl>
              <div className="relative">
                {/* Main container */}
                <div
                  onClick={handleContainerClick}
                  className={cn(
                    'flex flex-wrap items-center gap-1 w-full rounded-md border px-2 py-1',
                    'border-input bg-background cursor-text',
                    'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                    disabled && 'cursor-not-allowed opacity-50',
                    fieldState.error && 'border-red-500',
                    sizeClasses[inputSize],
                    className
                  )}
                >
                  {/* Selected tags */}
                  {selectedItems.map((item) => (
                    <span
                      key={item.id}
                      className={cn(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-md',
                        'bg-primary/10 text-primary text-xs font-medium',
                        'animate-in fade-in-0 zoom-in-95'
                      )}
                    >
                      {renderTag ? renderTag(item) : defaultRenderTag(item)}
                      {!disabled && (
                        <button
                          type="button"
                          onClick={(e) => handleRemove(item, e)}
                          className="p-0.5 hover:bg-primary/20 rounded transition-colors"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))}
                  
                  {/* Search input */}
                  <input
                    ref={inputRef}
                    type="text"
                    disabled={disabled}
                    placeholder={selectedItems.length === 0 ? placeholder : ''}
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                    className={cn(
                      'flex-1 min-w-[100px] bg-transparent border-0 outline-none',
                      'placeholder:text-muted-foreground text-sm py-1'
                    )}
                  />
                  
                  {/* Action buttons */}
                  <div className="flex items-center gap-1 ml-auto">
                    {selectedItems.length > 0 && !disabled && (
                      <button
                        type="button"
                        onClick={handleClearAll}
                        className="p-1 hover:bg-accent rounded transition-colors"
                        tabIndex={-1}
                      >
                        <X className="h-3.5 w-3.5 text-muted-foreground" />
                      </button>
                    )}
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    ) : (
                      <ChevronDown 
                        className={cn(
                          'h-4 w-4 text-muted-foreground transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )} 
                      />
                    )}
                  </div>
                </div>
                
                {/* Dropdown */}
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
                      <div 
                        className="overflow-auto"
                        style={{ maxHeight }}
                      >
                        {isLoading ? (
                          <div className="flex items-center justify-center py-6">
                            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                          </div>
                        ) : filteredOptions.length === 0 ? (
                          <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                            {searchValue 
                              ? 'No results found' 
                              : options.length === selectedItems.length
                                ? 'All items selected'
                                : 'Start typing to search...'}
                          </div>
                        ) : (
                          filteredOptions.map((item) => {
                            const isSelected = isItemSelected(item);
                            
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelect(item)}
                                disabled={maxSelections ? selectedItems.length >= maxSelections && !isSelected : false}
                                className={cn(
                                  'w-full text-left px-3 py-2 text-sm',
                                  'transition-colors duration-150',
                                  'hover:bg-accent',
                                  isSelected && 'bg-primary/10',
                                  maxSelections && selectedItems.length >= maxSelections && !isSelected && 'opacity-50 cursor-not-allowed'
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
                      
                      {/* Selection count */}
                      {selectedItems.length > 0 && (
                        <div className={cn(
                          'px-3 py-2 text-xs text-muted-foreground border-t border-border',
                          'flex items-center justify-between'
                        )}>
                          <span>{selectedItems.length} selected</span>
                          {maxSelections && (
                            <span>Max: {maxSelections}</span>
                          )}
                        </div>
                      )}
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

export default FormMultiSelect;
