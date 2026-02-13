"use client";

/**
 * Sales Dashboard (Dashsavdo)
 * 
 * Modular dashboard system implementing:
 * - Sales (Retail, Wholesale, Third-party)
 * - Marketing
 * - Parts
 * - Service
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Handshake, Megaphone, Settings, Wrench, 
  Store, Building2, ShoppingBag 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme';
import { Tabs, TabItem } from '@/components/ui';

// Import Tab Components
import { SalesTab } from './tabs/SalesTab';
import { MarketingTab } from './tabs/MarketingTab';
import { PartsTab } from './tabs/PartsTab';
import { ServiceTab } from './tabs/ServiceTab';

export default function SalesDashboard() {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  const mainTabs: TabItem[] = [
    {
      id: 'sales',
      label: 'Продажа',
      icon: <Handshake size={18} />,
      content: (
        <Tabs 
           variant="pills" 
           className="mt-6"
           items={[
             {
               id: 'retail',
               label: 'Комиссионная',
               icon: <Store size={16} />,
               content: <SalesTab type="retail" isDark={isDark} />
             },
             {
               id: 'wholesale',
               label: 'Оптовая',
               icon: <Building2 size={16} />,
               content: <SalesTab type="wholesale" isDark={isDark} />
             },
             {
               id: 'third',
               label: 'Розничная',
               icon: <ShoppingBag size={16} />,
               content: <SalesTab type="third" isDark={isDark} />
             }
           ]}
        />
      ),
    },
    {
      id: 'marketing',
      label: 'Маркетинг',
      icon: <Megaphone size={18} />,
      content: <MarketingTab isDark={isDark} />,
    },
    {
      id: 'parts',
      label: 'Запчасть',
      icon: <Settings size={18} />,
      content: <PartsTab isDark={isDark} />,
    },
    {
      id: 'service',
      label: 'Сервис',
      icon: <Wrench size={18} />,
      content: <ServiceTab isDark={isDark} />,
    },
  ];

  return (
    <div className={cn('min-h-screen p-6 transition-colors duration-300', isDark ? 'bg-gray-950' : 'bg-gray-50')}>
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="mb-8"
      >
        <h1 className={cn('text-3xl font-bold mb-2 tracking-tight', isDark ? 'text-white' : 'text-gray-900')}>
          Панель управления
        </h1>
        <p className={cn('text-sm', isDark ? 'text-gray-400' : 'text-gray-500')}>
          Единый центр мониторинга показателей
        </p>
      </motion.div>

      <Tabs items={mainTabs} variant="underline" size="lg" className="mb-6" />
    </div>
  );
}
