/**
 * FormDatePicker
 * 
 * Date picker component with calendar dropdown.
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
import { Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { format, parse, isValid, startOfMonth, endOfMonth, eachDayOfInterval, 
  isSameMonth, isSameDay, addMonths, subMonths, getDay, isToday } from 'date-fns';
import { ru, uz } from 'date-fns/locale';

// ============================================================================
// Types
// ============================================================================

export interface FormDatePickerProps {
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
  
  /** Allow clearing */
  clearable?: boolean;
  
  /** Date format for display */
  displayFormat?: string;
  
  /** Date format for value (API) */
  valueFormat?: string;
  
  /** Input size variant */
  inputSize?: 'sm' | 'md' | 'lg';
  
  /** Horizontal layout */
  horizontal?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Minimum date */
  minDate?: Date;
  
  /** Maximum date */
  maxDate?: Date;
  
  /** Disable specific dates */
  disabledDates?: Date[];
  
  /** Locale for date formatting */
  locale?: 'en' | 'ru' | 'uz';
  
  /** Custom className */
  className?: string;
}

// ============================================================================
// Helper
// ============================================================================

const locales = {
  en: undefined,
  ru,
  uz,
};

const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// ============================================================================
// Component
// ============================================================================

export const FormDatePicker: React.FC<FormDatePickerProps> = ({
  name,
  label,
  placeholder = 'Select date...',
  description,
  required,
  clearable = true,
  displayFormat = 'dd.MM.yyyy',
  valueFormat = 'yyyy-MM-dd',
  inputSize = 'md',
  horizontal,
  disabled,
  minDate,
  maxDate,
  disabledDates = [],
  locale = 'ru',
  className,
}) => {
  const { control, setValue, watch } = useFormContext();
  const [isOpen, setIsOpen] = React.useState(false);
  const [viewDate, setViewDate] = React.useState(new Date());
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  const value = watch(name);
  
  // Parse current value to Date
  const selectedDate = React.useMemo(() => {
    if (!value) return null;
    if (value instanceof Date) return value;
    const parsed = parse(value, valueFormat, new Date());
    return isValid(parsed) ? parsed : null;
  }, [value, valueFormat]);

  const sizeClasses = {
    sm: 'h-8 text-xs px-2',
    md: 'h-9 text-sm px-3',
    lg: 'h-10 text-base px-4',
  };

  // Get calendar days
  const calendarDays = React.useMemo(() => {
    const start = startOfMonth(viewDate);
    const end = endOfMonth(viewDate);
    const days = eachDayOfInterval({ start, end });
    
    // Add padding for first week
    const startDay = getDay(start);
    const padding = startDay === 0 ? 6 : startDay - 1;
    
    return { days, padding };
  }, [viewDate]);

  // Check if date is disabled
  const isDateDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    if (disabledDates.some(d => isSameDay(d, date))) return true;
    return false;
  };

  // Handle date selection
  const handleSelectDate = (date: Date) => {
    if (isDateDisabled(date)) return;
    
    const formatted = format(date, valueFormat);
    setValue(name, formatted, { shouldValidate: true });
    setIsOpen(false);
  };

  // Handle clear
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setValue(name, null, { shouldValidate: true });
  };

  // Navigate months
  const previousMonth = () => setViewDate(subMonths(viewDate, 1));
  const nextMonth = () => setViewDate(addMonths(viewDate, 1));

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

  // Update view date when selected date changes
  React.useEffect(() => {
    if (selectedDate) {
      setViewDate(selectedDate);
    }
  }, [selectedDate]);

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
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setIsOpen(!isOpen)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-md border',
                    'border-input bg-background text-left',
                    'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    'transition-colors duration-200',
                    sizeClasses[inputSize],
                    fieldState.error && 'border-red-500',
                    className
                  )}
                >
                  <span className={cn(
                    'flex-1',
                    !selectedDate && 'text-muted-foreground'
                  )}>
                    {selectedDate 
                      ? format(selectedDate, displayFormat, { locale: locales[locale] })
                      : placeholder
                    }
                  </span>
                  
                  <div className="flex items-center gap-1">
                    {clearable && selectedDate && !disabled && (
                      <span
                        role="button"
                        tabIndex={-1}
                        onClick={handleClear}
                        className="p-1 hover:bg-accent rounded"
                      >
                        <X className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <Calendar className="h-4 w-4 text-muted-foreground" />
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
                        'absolute z-50 mt-1 p-3',
                        'bg-popover border border-border rounded-md shadow-lg'
                      )}
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between mb-3">
                        <button
                          type="button"
                          onClick={previousMonth}
                          className="p-1 hover:bg-accent rounded transition-colors"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        
                        <span className="font-medium">
                          {format(viewDate, 'LLLL yyyy', { locale: locales[locale] })}
                        </span>
                        
                        <button
                          type="button"
                          onClick={nextMonth}
                          className="p-1 hover:bg-accent rounded transition-colors"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </div>
                      
                      {/* Week days */}
                      <div className="grid grid-cols-7 gap-1 mb-1">
                        {weekDays.map(day => (
                          <div 
                            key={day} 
                            className="w-8 h-8 flex items-center justify-center text-xs font-medium text-muted-foreground"
                          >
                            {day}
                          </div>
                        ))}
                      </div>
                      
                      {/* Days */}
                      <div className="grid grid-cols-7 gap-1">
                        {/* Padding */}
                        {Array.from({ length: calendarDays.padding }).map((_, i) => (
                          <div key={`pad-${i}`} className="w-8 h-8" />
                        ))}
                        
                        {/* Days */}
                        {calendarDays.days.map(day => {
                          const isSelected = selectedDate && isSameDay(day, selectedDate);
                          const isCurrentMonth = isSameMonth(day, viewDate);
                          const isDisabled = isDateDisabled(day);
                          const isTodayDate = isToday(day);
                          
                          return (
                            <button
                              key={day.toISOString()}
                              type="button"
                              disabled={isDisabled}
                              onClick={() => handleSelectDate(day)}
                              className={cn(
                                'w-8 h-8 text-sm rounded-md',
                                'transition-colors duration-150',
                                'hover:bg-accent',
                                !isCurrentMonth && 'text-muted-foreground',
                                isSelected && 'bg-primary text-primary-foreground hover:bg-primary',
                                isTodayDate && !isSelected && 'border border-primary',
                                isDisabled && 'opacity-50 cursor-not-allowed'
                              )}
                            >
                              {format(day, 'd')}
                            </button>
                          );
                        })}
                      </div>
                      
                      {/* Today button */}
                      <div className="mt-3 pt-3 border-t border-border">
                        <button
                          type="button"
                          onClick={() => handleSelectDate(new Date())}
                          className={cn(
                            'w-full py-1.5 text-sm text-center rounded-md',
                            'hover:bg-accent transition-colors'
                          )}
                        >
                          Today
                        </button>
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
