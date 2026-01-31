/**
 * Dashboard Page
 * 
 * Main dashboard displaying key metrics and quick actions.
 * Uses shared UI components and centralized translations.
 */

'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import {
  ClipboardList,
  Car,
  Users,
  DollarSign,
  Package,
  Clock,
  Warehouse,
  BadgeCheck,
  UserPlus,
  TrendingUp,
  Calculator,
  Plus,
  BarChart3,
} from 'lucide-react';

// Components
import { Section, MetricCard, QuickActionCard, LoadingSpinner } from '@/components/ui';

// Hooks & Stores
import { useThemeStore } from '@/stores/theme';
import { useTabsStore } from '@/stores/tabs';
import { useAuth } from '@/contexts/AuthContext';

// Translations & Config
import { useTranslations, dashboardTranslations } from '@/lib/i18n';
import { sectionThemes } from '@/config/theme';

// ============================================================================
// Types
// ============================================================================

interface DashboardData {
  orders: {
    total: number;
    active: number;
    completed: number;
    pending: number;
    trend: number;
  };
  vehicles: {
    stock: number;
    inTransit: number;
    reserved: number;
    sold: number;
    trend: number;
  };
  clients: {
    total: number;
    newMonth: number;
    active: number;
    vip: number;
    trend: number;
  };
  finance: {
    monthly: number;
    daily: number;
    avgOrder: number;
    growth: number;
  };
}

interface ActivityItem {
  action: string;
  details: string;
  time: string;
}

// ============================================================================
// Mock Data (Replace with API calls)
// ============================================================================

const MOCK_DATA: DashboardData = {
  orders: {
    total: 1234,
    active: 156,
    completed: 1045,
    pending: 33,
    trend: 12,
  },
  vehicles: {
    stock: 567,
    inTransit: 89,
    reserved: 45,
    sold: 892,
    trend: -3,
  },
  clients: {
    total: 2345,
    newMonth: 78,
    active: 892,
    vip: 156,
    trend: 8,
  },
  finance: {
    monthly: 2400000,
    daily: 156000,
    avgOrder: 45000,
    growth: 15,
  },
};

const MOCK_ACTIVITY: ActivityItem[] = [
  { action: 'Создан новый заказ', details: 'ORD-2024-001234', time: '2 мин назад' },
  { action: 'Клиент зарегистрирован', details: 'Иван Петров', time: '15 мин назад' },
  { action: 'Автомобиль доставлен', details: 'VIN: 1HGBH41JXMN109186', time: '1 час назад' },
  { action: 'Контракт подписан', details: 'Контракт #45678', time: '2 часа назад' },
  { action: 'Оплата получена', details: '$45,000.00', time: '3 часа назад' },
];

// ============================================================================
// Utility Functions
// ============================================================================

function useNumberFormatter() {
  return useMemo(() => ({
    format: (num: number, locale = 'ru-RU') => 
      new Intl.NumberFormat(locale).format(num),
    formatCurrency: (num: number, locale = 'ru-RU', currency = 'USD') =>
      new Intl.NumberFormat(locale, { 
        style: 'currency', 
        currency, 
        maximumFractionDigits: 0 
      }).format(num),
  }), []);
}

// ============================================================================
// Sub-components
// ============================================================================

interface ActivityListProps {
  items: ActivityItem[];
  title: string;
  description: string;
  viewAllLabel: string;
  isDark: boolean;
}

function ActivityList({ items, title, description, viewAllLabel, isDark }: ActivityListProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        rounded-2xl overflow-hidden
        ${isDark 
          ? 'bg-gray-800/60 border border-gray-700/50' 
          : 'bg-white border border-gray-200 shadow-md'
        }
      `}
    >
      <div className={`
        px-6 py-4 flex items-center justify-between border-b
        ${isDark ? 'border-gray-700/50' : 'border-gray-200'}
      `}>
        <div>
          <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h2>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {description}
          </p>
        </div>
        <button className={`
          text-sm font-medium px-3 py-1.5 rounded-lg transition-colors
          ${isDark 
            ? 'text-purple-400 hover:bg-purple-500/10' 
            : 'text-purple-600 hover:bg-purple-50'
          }
        `}>
          {viewAllLabel}
        </button>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                flex items-center justify-between pb-4
                ${index < items.length - 1 
                  ? `border-b ${isDark ? 'border-gray-700/50' : 'border-gray-200'}` 
                  : ''
                }
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`
                  w-2 h-2 rounded-full
                  ${index === 0 ? 'bg-green-500' : isDark ? 'bg-gray-600' : 'bg-gray-300'}
                `} />
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {item.action}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {item.details}
                  </p>
                </div>
              </div>
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {item.time}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export default function DashboardPage() {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  const { user, filial, biruniLangs } = useAuth();
  const { addTab } = useTabsStore();
  const t = useTranslations(dashboardTranslations);
  const pathname = usePathname();
  const formatter = useNumberFormatter();
  
  // Add dashboard to tabs on mount
  useEffect(() => {
    addTab({
      id: 'dashboard',
      title: t.pageTitle,
      path: pathname,
    });
  }, [addTab, t.pageTitle, pathname]);

  // Use biruniLangs for system-level labels if available
  const labels = useMemo(() => ({
    today: biruniLangs.dr_today || 'Сегодня',
    dashboard: biruniLangs.dashboard || 'Дэшборд',
    lastUpdate: biruniLangs.processing || 'Обновлено',
  }), [biruniLangs]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [data] = useState<DashboardData>(MOCK_DATA);
  const [activity] = useState<ActivityItem[]>(MOCK_ACTIVITY);
  const [lastUpdate] = useState(new Date());

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner fullScreen text={t.lastUpdate} />;
  }

  return (
    <div className={`min-h-screen p-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className={`text-3xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {t.pageTitle}
                {user?.name && <span className="text-purple-500">, {user.name}</span>}
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.pageSubtitle}
                {filial?.name && ` • ${filial.name}`}
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {t.lastUpdate}: {lastUpdate.toLocaleString()}
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-6">
          {/* Stats Grid - Top Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Orders Section */}
            <Section
              title={t.orders}
              icon={ClipboardList}
              theme="orders"
            >
              <div className="grid grid-cols-2 gap-4">
                <MetricCard
                  title={t.totalOrders}
                  value={formatter.format(data.orders.total)}
                  trend={data.orders.trend}
                  icon={Package}
                  color={sectionThemes.orders.primary}
                />
                <MetricCard
                  title={t.activeOrders}
                  value={formatter.format(data.orders.active)}
                  subtitle={`${Math.round(data.orders.active / data.orders.total * 100)}%`}
                  icon={Clock}
                  color={sectionThemes.orders.primary}
                />
              </div>
            </Section>

            {/* Vehicles Section */}
            <Section
              title={t.vehicles}
              icon={Car}
              theme="vehicles"
            >
              <div className="grid grid-cols-2 gap-4">
                <MetricCard
                  title={t.stockVehicles}
                  value={formatter.format(data.vehicles.stock)}
                  trend={data.vehicles.trend}
                  icon={Warehouse}
                  color={sectionThemes.vehicles.primary}
                />
                <MetricCard
                  title={t.sold}
                  value={formatter.format(data.vehicles.sold)}
                  subtitle={`${t.inTransit}: ${data.vehicles.inTransit}`}
                  icon={BadgeCheck}
                  color={sectionThemes.vehicles.primary}
                />
              </div>
            </Section>
          </div>

          {/* Stats Grid - Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Clients Section */}
            <Section
              title={t.clients}
              icon={Users}
              theme="clients"
            >
              <div className="grid grid-cols-2 gap-4">
                <MetricCard
                  title={t.totalClients}
                  value={formatter.format(data.clients.total)}
                  trend={data.clients.trend}
                  icon={Users}
                  color={sectionThemes.clients.primary}
                />
                <MetricCard
                  title={t.newClients}
                  value={formatter.format(data.clients.newMonth)}
                  subtitle={`VIP: ${data.clients.vip}`}
                  icon={UserPlus}
                  color={sectionThemes.clients.primary}
                />
              </div>
            </Section>

            {/* Finance Section */}
            <Section
              title={t.finance}
              icon={DollarSign}
              theme="finance"
            >
              <div className="grid grid-cols-2 gap-4">
                <MetricCard
                  title={t.monthlyRevenue}
                  value={formatter.formatCurrency(data.finance.monthly)}
                  trend={data.finance.growth}
                  icon={TrendingUp}
                  color={sectionThemes.finance.primary}
                />
                <MetricCard
                  title={t.avgOrderValue}
                  value={formatter.formatCurrency(data.finance.avgOrder)}
                  subtitle={`${t.dailyRevenue}: ${formatter.formatCurrency(data.finance.daily)}`}
                  icon={Calculator}
                  color={sectionThemes.finance.primary}
                />
              </div>
            </Section>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t.quickActions}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <QuickActionCard
                title={t.newOrder}
                description={t.newOrderDesc}
                icon={Plus}
              />
              <QuickActionCard
                title={t.addClient}
                description={t.addClientDesc}
                icon={UserPlus}
              />
              <QuickActionCard
                title={t.viewReports}
                description={t.viewReportsDesc}
                icon={BarChart3}
              />
            </div>
          </div>

          {/* Recent Activity */}
          <ActivityList
            items={activity}
            title={t.recentActivity}
            description={t.recentActivityDesc}
            viewAllLabel={t.viewAll}
            isDark={isDark}
          />
        </div>
      </div>
    </div>
  );
}
