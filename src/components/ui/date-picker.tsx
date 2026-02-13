"use client";

import * as React from 'react';
import { Calendar as CalendarIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { format, isValid, startOfMonth, endOfMonth, eachDayOfInterval, 
  isSameMonth, isSameDay, addMonths, subMonths, getDay, isToday } from 'date-fns';
import { ru, uz } from 'date-fns/locale';
import { cn } from '@/lib/utils';

// ============================================================================
// Types
// ============================================================================

export interface DatePickerProps {
  /** Selected date */
  value?: Date | null;
  
  /** Change handler */
  onChange?: (date: Date | null) => void;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Date format for display */
  displayFormat?: string;
  
  /** Input size variant */
  size?: 'sm' | 'md' | 'lg';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Allow clearing */
  clearable?: boolean;
  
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

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select date...',
  displayFormat = 'dd.MM.yyyy',
  size = 'md',
  disabled = false,
  clearable = true,
  minDate,
  maxDate,
  disabledDates = [],
  locale = 'ru',
  className,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [viewDate, setViewDate] = React.useState(value || new Date());
  const containerRef = React.useRef<HTMLDivElement>(null);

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
    onChange?.(date);
    setIsOpen(false);
  };

  // Handle clear
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(null);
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

  // Update view date when value changes
  React.useEffect(() => {
    if (value) {
      setViewDate(value);
    }
  }, [value]);

  return (
    <div className="relative" ref={containerRef}>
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
          sizeClasses[size],
          className
        )}
      >
        <span className={cn(
          'flex-1 truncate',
          !value && 'text-muted-foreground'
        )}>
          {value && isValid(value)
            ? format(value, displayFormat, { locale: locales[locale] })
            : placeholder
          }
        </span>
        
        <div className="flex items-center gap-1">
          {clearable && value && !disabled && (
            <span
              role="button"
              tabIndex={-1}
              onClick={handleClear}
              className="p-1 hover:bg-accent rounded"
            >
              <X className="h-3.5 w-3.5" />
            </span>
          )}
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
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
              'absolute z-50 mt-1 p-3 min-w-[280px]',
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
                const isSelected = value && isSameDay(day, value);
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
                Сегодня
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
