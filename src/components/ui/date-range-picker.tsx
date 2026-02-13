"use client";

import * as React from 'react';
import { Calendar as CalendarIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { format, isValid, startOfMonth, endOfMonth, eachDayOfInterval, 
  isSameMonth, isSameDay, addMonths, subMonths, getDay, isToday, isWithinInterval } from 'date-fns';
import { ru, uz } from 'date-fns/locale';
import { cn } from '@/lib/utils';

// ============================================================================
// Types
// ============================================================================

export interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

export interface DateRangePickerProps {
  /** Selected date range */
  value?: DateRange;
  
  /** Change handler */
  onChange?: (range: DateRange | undefined) => void;
  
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

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select date range...',
  displayFormat = 'dd.MM.yyyy',
  size = 'md',
  disabled = false,
  clearable = true,
  minDate,
  maxDate,
  locale = 'ru',
  className,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [viewDate, setViewDate] = React.useState(value?.from || new Date());
  const [hoverDate, setHoverDate] = React.useState<Date | null>(null);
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
    return false;
  };

  // Handle date selection
  const handleSelectDate = (date: Date) => {
    if (isDateDisabled(date)) return;

    if (!value?.from || (value.from && value.to)) {
      // Start new selection
      onChange?.({ from: date, to: undefined });
    } else {
      // Complete selection
      if (date < value.from) {
        onChange?.({ from: date, to: value.from });
      } else {
        onChange?.({ from: value.from, to: date });
      }
      setIsOpen(false);
    }
  };

  // Handle clear
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(undefined);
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

  // Update view date when value changes (only if not open or no selection in progress)
  React.useEffect(() => {
    if (value?.from && !isOpen) {
      setViewDate(value.from);
    }
  }, [value, isOpen]);

  // Format display text
  const displayText = React.useMemo(() => {
    if (!value?.from) return placeholder;
    const fromStr = format(value.from, displayFormat, { locale: locales[locale] });
    if (!value.to) return fromStr;
    const toStr = format(value.to, displayFormat, { locale: locales[locale] });
    return `${fromStr} - ${toStr}`;
  }, [value, displayFormat, locale, placeholder]);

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
          !value?.from && 'text-muted-foreground'
        )}>
          {displayText}
        </span>
        
        <div className="flex items-center gap-1">
          {clearable && value?.from && !disabled && (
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
                const isSelected = (value?.from && isSameDay(day, value.from)) || 
                                 (value?.to && isSameDay(day, value.to));
                
                const isInRange = value?.from && value?.to && 
                                isWithinInterval(day, { start: value.from, end: value.to });
                                
                const isHoveredInRange = value?.from && !value?.to && hoverDate && 
                                       isWithinInterval(day, { 
                                         start: value.from < hoverDate ? value.from : hoverDate, 
                                         end: value.from < hoverDate ? hoverDate : value.from 
                                       });

                const isCurrentMonth = isSameMonth(day, viewDate);
                const isDisabled = isDateDisabled(day);
                const isTodayDate = isToday(day);
                
                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleSelectDate(day)}
                    onMouseEnter={() => setHoverDate(day)}
                    onMouseLeave={() => setHoverDate(null)}
                    className={cn(
                      'w-8 h-8 text-sm rounded-md relative z-10',
                      'transition-colors duration-150',
                      !isSelected && !isInRange && !isHoveredInRange && 'hover:bg-accent',
                      !isCurrentMonth && 'text-muted-foreground',
                      isSelected && 'bg-primary text-primary-foreground hover:bg-primary',
                      (isInRange || isHoveredInRange) && !isSelected && 'bg-primary/10 text-primary',
                      isTodayDate && !isSelected && !isInRange && 'border border-primary',
                      isDisabled && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    {format(day, 'd')}
                  </button>
                );
              })}
            </div>
            
            {/* Footer */}
            <div className="mt-3 pt-3 border-t border-border flex justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  onChange?.({ from: today, to: today });
                  setIsOpen(false);
                }}
                className={cn(
                  'flex-1 py-1.5 text-sm text-center rounded-md',
                  'hover:bg-accent transition-colors'
                )}
              >
                Сегодня
              </button>
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  const start = startOfMonth(today);
                  const end = endOfMonth(today);
                  onChange?.({ from: start, to: end });
                  setIsOpen(false);
                }}
                className={cn(
                  'flex-1 py-1.5 text-sm text-center rounded-md',
                  'hover:bg-accent transition-colors'
                )}
              >
                Этот месяц
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
