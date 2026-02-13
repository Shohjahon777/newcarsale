"use client";

import React from 'react';
import { Users, Target, Activity, DollarSign, Megaphone } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { DashboardCard } from '../components/DashboardCard';
import { DonutChart, SalesFunnelChart, TrendAreaChart } from '../components/Charts';
import { cn } from '@/lib/utils';

interface MarketingTabProps {
  isDark: boolean;
}

export function MarketingTab({ isDark }: MarketingTabProps) {
  const stats = [
    { title: 'Лиды', value: '1,245', icon: Users, color: '#3B82F6', trend: 15, description: 'За последние 30 дней' },
    { title: 'Конверсия', value: '3.2', suffix: '%', icon: Target, color: '#8B5CF6', trend: 2.1 },
    { title: 'CPL', value: '45,000', suffix: ' сум', icon: DollarSign, color: '#F59E0B', trend: -5, description: 'Стоимость лида' },
    { title: 'ROI', value: '245', suffix: '%', icon: Activity, color: '#10B981', trend: 12 },
  ];

  const channelsData = [
    { name: 'Instagram', value: 450, color: '#E1306C' },
    { name: 'Facebook', value: 320, color: '#1877F2' },
    { name: 'Telegram', value: 280, color: '#0088CC' },
    { name: 'Сайт', value: 150, color: '#333333' },
    { name: 'Google Ads', value: 45, color: '#F59E0B' },
  ];

  const funnelData = [
    { name: 'Показы', value: 50000, fill: '#3B82F6' },
    { name: 'Клики', value: 12000, fill: '#6366F1' },
    { name: 'Лиды', value: 1245, fill: '#8B5CF6' },
    { name: 'Встречи', value: 450, fill: '#EC4899' },
    { name: 'Продажи', value: 120, fill: '#10B981' },
  ];

  const trendData = Array.from({ length: 12 }, (_, i) => ({
    name: `W${i + 1}`,
    value: Math.floor(Math.random() * 100) + 50 + (i * 5),
  }));

  const campaigns = [
    { name: 'Летняя распродажа', status: 'Активна', budget: '5,000,000', leads: 342, roi: '180%' },
    { name: 'Новый Tracker', status: 'Завершена', budget: '12,000,000', leads: 850, roi: '320%' },
    { name: 'Trade-In Акция', status: 'Активна', budget: '3,500,000', leads: 120, roi: '150%' },
    { name: 'Instagram Ретаргетинг', status: 'Пауза', budget: '1,200,000', leads: 45, roi: '95%' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} isDark={isDark} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard title="Воронка продаж" subtitle="Конверсия по этапам" className="lg:col-span-1" isDark={isDark}>
          <div className="h-[300px] p-2">
            <SalesFunnelChart data={funnelData} isDark={isDark} />
          </div>
        </DashboardCard>

        <DashboardCard title="Динамика лидов" subtitle="Еженедельный прирост" className="lg:col-span-2" isDark={isDark}>
          <div className="h-[300px] p-4">
            <TrendAreaChart data={trendData} isDark={isDark} colors={['#3B82F6']} />
          </div>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard title="Источники" subtitle="Распределение трафика" isDark={isDark}>
          <div className="h-[300px] p-4">
            <DonutChart data={channelsData} isDark={isDark} />
          </div>
        </DashboardCard>

        <DashboardCard title="Кампании" subtitle="Эффективность рекламы" className="lg:col-span-2" isDark={isDark} icon={Megaphone}>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={cn('border-b text-xs uppercase', isDark ? 'border-gray-800 text-gray-400' : 'border-gray-100 text-gray-500')}>
                  <th className="px-6 py-3 text-left">Кампания</th>
                  <th className="px-6 py-3 text-left">Статус</th>
                  <th className="px-6 py-3 text-right">Бюджет</th>
                  <th className="px-6 py-3 text-center">Лиды</th>
                  <th className="px-6 py-3 text-right">ROI</th>
                </tr>
              </thead>
              <tbody className={cn(isDark ? 'text-gray-300' : 'text-gray-600')}>
                {campaigns.map((row, i) => (
                  <tr key={i} className={cn('border-b last:border-0', isDark ? 'border-gray-800' : 'border-gray-50')}>
                    <td className="px-6 py-4 font-medium">{row.name}</td>
                    <td className="px-6 py-4">
                      <span className={cn('px-2 py-1 rounded-full text-xs font-medium', 
                        row.status === 'Активна' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 
                        row.status === 'Завершена' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400'
                      )}>{row.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right">{row.budget}</td>
                    <td className="px-6 py-4 text-center">{row.leads}</td>
                    <td className={cn("px-6 py-4 text-right font-bold", isDark ? "text-green-400" : "text-green-600")}>{row.roi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
