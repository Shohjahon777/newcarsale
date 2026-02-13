/**
 * Module & AI Feature Definitions for the Intro Dashboard
 *
 * Centralized registry of workspace modules (icons, colors, descriptions,
 * mock micro-stats) and upcoming AI feature cards.
 */

import {
  BarChart3,
  ShoppingCart,
  Headphones,
  Users,
  Wrench,
  Package,
  Sparkles,
  TrendingUp,
  Bot,
  FileSearch,
  Brain,
  ShieldAlert,
  ClipboardList,
  UserPlus,
  FileBarChart,
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from 'lucide-react';

// ============================================================================
// Workspace Module Definitions
// ============================================================================

export interface ModuleDefinition {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accentColor: string;       // Tailwind color name (e.g. "blue", "purple")
  gradient: string;           // Tailwind gradient classes
  href: string;               // Default navigation target
  stats: { label: string; value: string }[];
  /** Matches against top-level menu item name (case-insensitive partial) */
  menuMatchPatterns: string[];
}

export const MODULE_REGISTRY: ModuleDefinition[] = [
  {
    id: 'analytics',
    title: 'Аналитика',
    description: 'Дашборды, контракты, финансы и отчёты',
    icon: BarChart3,
    accentColor: 'blue',
    gradient: 'from-blue-500 to-cyan-400',
    href: '/ap/dashboards/dashsavdo',
    stats: [
      { label: 'Отчётов', value: '24' },
      { label: 'Обновлено', value: 'Сейчас' },
    ],
    menuMatchPatterns: ['аналитик', 'dashboard', 'дашборд', 'панель'],
  },
  {
    id: 'sales',
    title: 'Торговля',
    description: 'Заказы, клиенты, товары и продажи',
    icon: ShoppingCart,
    accentColor: 'emerald',
    gradient: 'from-emerald-500 to-teal-400',
    href: '/form/ap/orders',
    stats: [
      { label: 'Новых', value: '12' },
      { label: 'В работе', value: '47' },
    ],
    menuMatchPatterns: ['торговл', 'продаж', 'sales', 'заказ'],
  },
  {
    id: 'callcenter',
    title: 'Кол-центр',
    description: 'Звонки, заявки и обращения',
    icon: Headphones,
    accentColor: 'violet',
    gradient: 'from-violet-500 to-purple-400',
    href: '/form/ap/calls',
    stats: [
      { label: 'Сегодня', value: '89' },
      { label: 'Ожидают', value: '5' },
    ],
    menuMatchPatterns: ['кол-центр', 'колл', 'call', 'звонк'],
  },
  {
    id: 'crm',
    title: 'CRM',
    description: 'Клиенты, сделки и воронки',
    icon: Users,
    accentColor: 'amber',
    gradient: 'from-amber-500 to-orange-400',
    href: '/form/ap/clients',
    stats: [
      { label: 'Лидов', value: '34' },
      { label: 'Конверсия', value: '18%' },
    ],
    menuMatchPatterns: ['crm', 'клиент', 'client', 'лид'],
  },
  {
    id: 'service',
    title: 'Сервис',
    description: 'ТО, ремонт и обслуживание',
    icon: Wrench,
    accentColor: 'sky',
    gradient: 'from-sky-500 to-blue-400',
    href: '/form/ap/service',
    stats: [
      { label: 'Записей', value: '16' },
      { label: 'В работе', value: '8' },
    ],
    menuMatchPatterns: ['сервис', 'service', 'ремонт', 'то'],
  },
  {
    id: 'parts',
    title: 'Запчасти',
    description: 'Каталог, заказы и остатки',
    icon: Package,
    accentColor: 'rose',
    gradient: 'from-rose-500 to-pink-400',
    href: '/form/ap/parts',
    stats: [
      { label: 'Позиций', value: '1,240' },
      { label: 'Заказов', value: '23' },
    ],
    menuMatchPatterns: ['запчаст', 'parts', 'склад', 'запас'],
  },
];

// ============================================================================
// Quick Actions
// ============================================================================

export interface QuickAction {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
  color: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'new-order', label: 'Новый заказ', icon: ClipboardList, href: '/form/ap/orders', color: 'emerald' },
  { id: 'add-client', label: 'Добавить клиента', icon: UserPlus, href: '/form/ap/clients', color: 'blue' },
  { id: 'reports', label: 'Отчёты', icon: FileBarChart, href: '/form/ap/reports', color: 'violet' },
  { id: 'dashboard', label: 'Панель продаж', icon: LayoutDashboard, href: '/ap/dashboards/dashsavdo', color: 'amber' },
  { id: 'settings', label: 'Настройки', icon: Settings, href: '/colors', color: 'gray' },
];

// ============================================================================
// AI Feature Definitions (Coming Soon)
// ============================================================================

export interface AIFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  tags: string[];
}

export const AI_FEATURES: AIFeature[] = [
  {
    id: 'report-builder',
    title: 'AI Генератор отчётов',
    description:
      'Создавайте отчёты на естественном языке. Напишите «Продажи по моделям за Q4» и получите визуализацию мгновенно.',
    icon: Sparkles,
    gradient: 'from-purple-500 to-violet-600',
    tags: ['NLP', 'Аналитика'],
  },
  {
    id: 'forecasting',
    title: 'Умное прогнозирование',
    description:
      'Прогноз спроса на базе ML. Узнайте, сколько единиц продадите в следующем месяце с доверительным интервалом.',
    icon: TrendingUp,
    gradient: 'from-blue-500 to-cyan-500',
    tags: ['ML', 'Прогнозы'],
  },
  {
    id: 'copilot',
    title: 'AI Ассистент',
    description:
      'Ваш ERP-копайлот. Задавайте вопросы по данным, получайте помощь в заполнении форм, навигации по системе.',
    icon: Bot,
    gradient: 'from-emerald-500 to-teal-500',
    tags: ['Чат', 'Копайлот'],
  },
  {
    id: 'doc-intelligence',
    title: 'Анализ документов',
    description:
      'Автоматическое извлечение данных из контрактов, счетов и документов клиентов. Загрузите PDF — получите структурированные данные.',
    icon: FileSearch,
    gradient: 'from-amber-500 to-orange-500',
    tags: ['OCR', 'Извлечение'],
  },
  {
    id: 'customer-intelligence',
    title: 'Клиентская аналитика',
    description:
      'AI-сегментация клиентов, предсказание оттока и рекомендации следующего лучшего действия.',
    icon: Brain,
    gradient: 'from-rose-500 to-pink-500',
    tags: ['CRM', 'Инсайты'],
  },
  {
    id: 'anomaly-detection',
    title: 'Обнаружение аномалий',
    description:
      'Автоматические оповещения о нетипичных паттернах в продажах, складских остатках, ценообразовании или финансах.',
    icon: ShieldAlert,
    gradient: 'from-red-500 to-rose-600',
    tags: ['Мониторинг', 'Алерты'],
  },
];

// ============================================================================
// Metrics (Mock) — TODO: Replace with real API calls
// ============================================================================

export interface MetricChip {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  trend: number;          // percentage change
  sparkline: number[];    // last 7 data points
  suffix?: string;
  /** TODO: API endpoint for real data */
  apiEndpoint?: string;
}

export const MOCK_METRICS: MetricChip[] = [
  {
    id: 'orders-today',
    label: 'Заказы сегодня',
    value: 47,
    formattedValue: '47',
    trend: 12,
    sparkline: [28, 35, 41, 38, 44, 39, 47],
    apiEndpoint: '/b/ap/order_list&get_header_data',
  },
  {
    id: 'revenue',
    label: 'Выручка',
    value: 2_400_000_000,
    formattedValue: '2.4 млрд',
    trend: 8,
    sparkline: [1.8, 2.0, 1.9, 2.1, 2.3, 2.2, 2.4],
    suffix: 'сум',
    apiEndpoint: '/b/ap/order_list&get_header_data',
  },
  {
    id: 'stock',
    label: 'Склад авто',
    value: 312,
    formattedValue: '312',
    trend: -3,
    sparkline: [340, 328, 335, 320, 318, 315, 312],
    suffix: 'ед.',
  },
  {
    id: 'clients',
    label: 'Активные клиенты',
    value: 1845,
    formattedValue: '1 845',
    trend: 5,
    sparkline: [1650, 1700, 1720, 1760, 1790, 1820, 1845],
    apiEndpoint: '/b/core/intro/dashboard$trafik',
  },
  {
    id: 'tasks',
    label: 'Задачи',
    value: 9,
    formattedValue: '9',
    trend: -15,
    sparkline: [14, 12, 11, 15, 13, 10, 9],
    apiEndpoint: '/b/core/intro/dashboard$daily_contact',
  },
];
