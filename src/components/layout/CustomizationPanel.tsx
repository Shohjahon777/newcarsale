/**
 * CustomizationPanel
 * 
 * A comprehensive settings panel for customizing the app's appearance.
 * Slides in from the right side of the screen.
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Palette, 
  Layout, 
  Type, 
  Sparkles,
  Monitor,
  Sidebar,
  Grid3X3,
  Table,
  RotateCcw,
  Check,
  ChevronRight,
  Sun,
  Moon,
  Image as ImageIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  useCustomizationStore, 
  COLOR_PRESETS, 
  SIDEBAR_STYLES,
  BACKGROUND_IMAGES,
  type ColorPreset,
  type SidebarStyle,
  type LayoutDensity,
  type FontScale,
  type BorderRadius,
} from '@/stores/customization';
import { useThemeStore } from '@/stores/theme';

// ============================================================================
// Types
// ============================================================================

interface CustomizationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabId = 'colors' | 'layout' | 'sidebar' | 'background' | 'typography' | 'tables';

// ============================================================================
// Color Swatch Component
// ============================================================================

const ColorSwatch: React.FC<{
  color: string;
  name: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ color, name, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={cn(
      'group relative flex flex-col items-center gap-2 p-2 rounded-lg transition-all',
      'hover:bg-gray-100 dark:hover:bg-gray-800',
      isActive && 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-900'
    )}
    style={{ ['--tw-ring-color' as string]: color }}
  >
    <div
      className="w-10 h-10 rounded-lg shadow-lg flex items-center justify-center"
      style={{ backgroundColor: color }}
    >
      {isActive && <Check className="h-5 w-5 text-white" />}
    </div>
    <span className="text-[10px] font-medium text-gray-600 dark:text-gray-400 capitalize">
      {name}
    </span>
  </button>
);

// ============================================================================
// Option Button Component
// ============================================================================

const OptionButton: React.FC<{
  label: string;
  description?: string;
  isActive: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  preview?: React.ReactNode;
}> = ({ label, description, isActive, onClick, icon, preview }) => (
  <button
    onClick={onClick}
    className={cn(
      'flex items-center gap-3 p-3 rounded-lg border transition-all text-left w-full',
      isActive 
        ? 'border-[var(--primary)] bg-[var(--primary)]/5' 
        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
    )}
  >
    {icon && (
      <div className={cn(
        'shrink-0 w-8 h-8 rounded-md flex items-center justify-center',
        isActive ? 'bg-[var(--primary)] text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
      )}>
        {icon}
      </div>
    )}
    {preview && (
      <div className="shrink-0">
        {preview}
      </div>
    )}
    <div className="flex-1 min-w-0">
      <span className={cn(
        'text-sm font-medium',
        isActive ? 'text-[var(--primary)]' : 'text-gray-700 dark:text-gray-300'
      )}>
        {label}
      </span>
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          {description}
        </p>
      )}
    </div>
    {isActive && (
      <Check className="h-4 w-4 text-[var(--primary)] shrink-0" />
    )}
  </button>
);

// ============================================================================
// Slider Component
// ============================================================================

const Slider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}> = ({ label, value, min, max, step = 1, unit = '', onChange }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span className="text-sm font-medium text-gray-900 dark:text-white">
        {value}{unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
    />
  </div>
);

// ============================================================================
// Toggle Component
// ============================================================================

const Toggle: React.FC<{
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, description, checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className="flex items-center justify-between w-full py-2"
  >
    <div>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
      )}
    </div>
    <div
      className={cn(
        'relative w-11 h-6 rounded-full transition-colors',
        checked ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
      )}
    >
      <div
        className={cn(
          'absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform',
          checked ? 'translate-x-6' : 'translate-x-1'
        )}
      />
    </div>
  </button>
);

// ============================================================================
// Section Component
// ============================================================================

const Section: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div className="space-y-3">
    <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
      {title}
    </h4>
    {children}
  </div>
);

// ============================================================================
// Main Component
// ============================================================================

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('colors');
  const { mode, toggleMode } = useThemeStore();
  const isDark = mode === 'dark';
  
  const {
    colorPreset,
    sidebarStyle,
    sidebarWidth,
    sidebarCollapsed,
    density,
    fontScale,
    borderRadius,
    backgroundImage,
    backgroundOpacity,
    enableAnimations,
    animationSpeed,
    cardStyle,
    tableStripes,
    tableHoverEffect,
    tableBorders,
    setColorPreset,
    setSidebarStyle,
    setSidebarWidth,
    toggleSidebar,
    setDensity,
    setFontScale,
    setBorderRadius,
    setBackgroundImage,
    setBackgroundOpacity,
    setEnableAnimations,
    setAnimationSpeed,
    setCardStyle,
    setTableStripes,
    setTableHoverEffect,
    setTableBorders,
    resetToDefaults,
  } = useCustomizationStore();

  const tabs: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: 'colors', label: 'Цвета', icon: <Palette size={16} /> },
    { id: 'layout', label: 'Макет', icon: <Layout size={16} /> },
    { id: 'sidebar', label: 'Сайдбар', icon: <Sidebar size={16} /> },
    { id: 'background', label: 'Фон', icon: <ImageIcon size={16} /> },
    { id: 'typography', label: 'Текст', icon: <Type size={16} /> },
    { id: 'tables', label: 'Таблицы', icon: <Table size={16} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          
          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={cn(
              'fixed right-0 top-0 bottom-0 w-[420px] z-50 flex flex-col',
              'border-l shadow-2xl',
              isDark 
                ? 'bg-[#1e1e2d] border-gray-800' 
                : 'bg-white border-gray-200'
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900 dark:text-white">
                    Настройки
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Персонализация интерфейса
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={resetToDefaults}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  title="Сбросить настройки"
                >
                  <RotateCcw size={18} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Theme Mode Toggle */}
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-2 p-1 rounded-lg bg-gray-100 dark:bg-gray-800">
                <button
                  onClick={() => mode !== 'light' && toggleMode()}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all text-sm font-medium',
                    mode === 'light' 
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' 
                      : 'text-gray-500'
                  )}
                >
                  <Sun size={16} />
                  Светлая
                </button>
                <button
                  onClick={() => mode !== 'dark' && toggleMode()}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all text-sm font-medium',
                    mode === 'dark' 
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' 
                      : 'text-gray-500'
                  )}
                >
                  <Moon size={16} />
                  Тёмная
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-gray-800 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2',
                    activeTab === tab.id 
                      ? 'border-[var(--primary)] text-[var(--primary)]' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Colors Tab */}
              {activeTab === 'colors' && (
                <>
                  <Section title="Основной цвет">
                    <div className="grid grid-cols-6 gap-2">
                      {(Object.keys(COLOR_PRESETS) as Array<Exclude<ColorPreset, 'custom'>>).map((preset) => (
                        <ColorSwatch
                          key={preset}
                          color={COLOR_PRESETS[preset].primary}
                          name={preset}
                          isActive={colorPreset === preset}
                          onClick={() => setColorPreset(preset)}
                        />
                      ))}
                    </div>
                  </Section>

                  <Section title="Стиль карточек">
                    <div className="grid grid-cols-2 gap-2">
                      {(['flat', 'elevated', 'bordered', 'glass'] as const).map((style) => (
                        <OptionButton
                          key={style}
                          label={style === 'flat' ? 'Плоский' : style === 'elevated' ? 'С тенью' : style === 'bordered' ? 'С рамкой' : 'Стекло'}
                          isActive={cardStyle === style}
                          onClick={() => setCardStyle(style)}
                        />
                      ))}
                    </div>
                  </Section>
                </>
              )}

              {/* Layout Tab */}
              {activeTab === 'layout' && (
                <>
                  <Section title="Плотность интерфейса">
                    <div className="space-y-2">
                      {(['compact', 'comfortable', 'spacious'] as LayoutDensity[]).map((d) => (
                        <OptionButton
                          key={d}
                          label={d === 'compact' ? 'Компактный' : d === 'comfortable' ? 'Комфортный' : 'Просторный'}
                          description={
                            d === 'compact' ? 'Больше контента на экране' : 
                            d === 'comfortable' ? 'Оптимальный баланс' : 
                            'Больше воздуха между элементами'
                          }
                          isActive={density === d}
                          onClick={() => setDensity(d)}
                          icon={<Grid3X3 size={16} />}
                        />
                      ))}
                    </div>
                  </Section>

                  <Section title="Скругление углов">
                    <div className="grid grid-cols-5 gap-2">
                      {(['none', 'small', 'medium', 'large', 'full'] as BorderRadius[]).map((r) => (
                        <button
                          key={r}
                          onClick={() => setBorderRadius(r)}
                          className={cn(
                            'aspect-square flex items-center justify-center border transition-all',
                            borderRadius === r 
                              ? 'border-[var(--primary)] bg-[var(--primary)]/10' 
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600',
                            r === 'none' && 'rounded-none',
                            r === 'small' && 'rounded-sm',
                            r === 'medium' && 'rounded-md',
                            r === 'large' && 'rounded-lg',
                            r === 'full' && 'rounded-full'
                          )}
                        >
                          <div 
                            className={cn(
                              'w-6 h-6 bg-[var(--primary)]',
                              r === 'none' && 'rounded-none',
                              r === 'small' && 'rounded-sm',
                              r === 'medium' && 'rounded-md',
                              r === 'large' && 'rounded-lg',
                              r === 'full' && 'rounded-full'
                            )}
                          />
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center capitalize">
                      {borderRadius}
                    </p>
                  </Section>

                  <Section title="Анимации">
                    <Toggle
                      label="Включить анимации"
                      checked={enableAnimations}
                      onChange={setEnableAnimations}
                    />
                    {enableAnimations && (
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {(['slow', 'normal', 'fast'] as const).map((speed) => (
                          <OptionButton
                            key={speed}
                            label={speed === 'slow' ? 'Медленно' : speed === 'normal' ? 'Нормально' : 'Быстро'}
                            isActive={animationSpeed === speed}
                            onClick={() => setAnimationSpeed(speed)}
                          />
                        ))}
                      </div>
                    )}
                  </Section>
                </>
              )}

              {/* Sidebar Tab */}
              {activeTab === 'sidebar' && (
                <>
                  <Section title="Стиль сайдбара">
                    <div className="space-y-2">
                      {(Object.keys(SIDEBAR_STYLES) as SidebarStyle[]).map((style) => (
                        <OptionButton
                          key={style}
                          label={
                            style === 'default' ? 'Стандартный' :
                            style === 'light' ? 'Светлый' :
                            style === 'gradient' ? 'Градиент' :
                            style === 'glass' ? 'Стекло' :
                            'Минимальный'
                          }
                          isActive={sidebarStyle === style}
                          onClick={() => setSidebarStyle(style)}
                          preview={
                            <div className={cn(
                              'w-8 h-12 rounded border border-gray-300 dark:border-gray-600',
                              style === 'glass' && 'backdrop-blur-sm'
                            )} 
                            style={{
                              background: isDark 
                                ? SIDEBAR_STYLES[style].backgroundDark 
                                : SIDEBAR_STYLES[style].background
                            }}
                            />
                          }
                        />
                      ))}
                    </div>
                  </Section>

                  <Section title="Ширина сайдбара">
                    <Slider
                      label="Ширина"
                      value={sidebarWidth}
                      min={200}
                      max={350}
                      unit="px"
                      onChange={setSidebarWidth}
                    />
                  </Section>

                  <Section title="Свёрнутый режим">
                    <Toggle
                      label="Свернуть сайдбар"
                      description="Показывать только иконки"
                      checked={sidebarCollapsed}
                      onChange={toggleSidebar}
                    />
                  </Section>
                </>
              )}

              {/* Background Tab */}
              {activeTab === 'background' && (
                <>
                  <Section title="Фоновое изображение">
                    <div className="grid grid-cols-3 gap-2">
                      {BACKGROUND_IMAGES.map((bg) => (
                        <button
                          key={bg.id}
                          onClick={() => setBackgroundImage(bg.id === 'none' ? '' : bg.url)}
                          className={cn(
                            'aspect-video rounded-lg border-2 transition-all overflow-hidden',
                            backgroundImage === bg.url || (bg.id === 'none' && !backgroundImage)
                              ? 'border-[var(--primary)] ring-2 ring-[var(--primary)]/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          )}
                          style={{
                            background: bg.url || (isDark ? '#1e1e2d' : '#f3f4f6')
                          }}
                        >
                          {bg.id === 'none' && (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                              <X size={24} />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </Section>

                  {backgroundImage && (
                    <Section title="Прозрачность фона">
                      <Slider
                        label="Прозрачность"
                        value={backgroundOpacity}
                        min={10}
                        max={100}
                        unit="%"
                        onChange={setBackgroundOpacity}
                      />
                    </Section>
                  )}
                </>
              )}

              {/* Typography Tab */}
              {activeTab === 'typography' && (
                <>
                  <Section title="Размер шрифта">
                    <div className="space-y-2">
                      {(['small', 'medium', 'large'] as FontScale[]).map((scale) => (
                        <OptionButton
                          key={scale}
                          label={scale === 'small' ? 'Мелкий' : scale === 'medium' ? 'Средний' : 'Крупный'}
                          description={scale === 'small' ? '14px' : scale === 'medium' ? '16px' : '18px'}
                          isActive={fontScale === scale}
                          onClick={() => setFontScale(scale)}
                          icon={<Type size={scale === 'small' ? 14 : scale === 'medium' ? 16 : 18} />}
                        />
                      ))}
                    </div>
                  </Section>
                </>
              )}

              {/* Tables Tab */}
              {activeTab === 'tables' && (
                <>
                  <Section title="Стиль таблиц">
                    <div className="space-y-3">
                      <Toggle
                        label="Полосатые строки"
                        description="Чередующиеся цвета строк"
                        checked={tableStripes}
                        onChange={setTableStripes}
                      />
                      <Toggle
                        label="Эффект наведения"
                        description="Подсветка при наведении"
                        checked={tableHoverEffect}
                        onChange={setTableHoverEffect}
                      />
                      <Toggle
                        label="Границы ячеек"
                        description="Показывать разделители"
                        checked={tableBorders}
                        onChange={setTableBorders}
                      />
                    </div>
                  </Section>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                Настройки сохраняются автоматически
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CustomizationPanel;
