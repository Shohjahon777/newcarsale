"use client";

import React from 'react';
import { DollarSign, AlertTriangle, RefreshCw, Truck, Settings } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { DashboardCard } from '../components/DashboardCard';
import { DonutChart, SimpleBarChart, GaugeChart } from '../components/Charts';
import { cn } from '@/lib/utils';

interface PartsTabProps {
  isDark: boolean;
}

export function PartsTab({ isDark }: PartsTabProps) {
  const stats = [
    { title: 'Стоимость склада', value: '4.2', suffix: ' млрд', icon: DollarSign, color: '#10B981', trend: 5 },
    { title: 'Низкий остаток', value: '24', suffix: ' SKU', icon: AlertTriangle, color: '#EF4444', trend: -2, description: 'Требует внимания' },
    { title: 'Оборачиваемость', value: '4.5', suffix: 'x', icon: RefreshCw, color: '#3B82F6', trend: 0.5 },
    { title: 'В пути', value: '12', suffix: ' заказов', icon: Truck, color: '#F59E0B', trend: 3 },
  ];

  const categories = [
    { name: 'Двигатель', value: 4500, color: '#EF4444' },
    { name: 'Ходовая', value: 3200, color: '#F59E0B' },
    { name: 'Кузов', value: 2800, color: '#3B82F6' },
    { name: 'Электрика', value: 1500, color: '#10B981' },
    { name: 'Расходники', value: 5500, color: '#8B5CF6' },
  ];

  const stockHealth = [
    { name: 'Healthy', value: 75, color: '#10B981' },
  ];

  const turnoverData = [
    { name: 'Янв', value: 2.1 }, { name: 'Фев', value: 2.4 }, { name: 'Мар', value: 3.0 },
    { name: 'Апр', value: 3.8 }, { name: 'Май', value: 4.2 }, { name: 'Июн', value: 4.5 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} isDark={isDark} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <DashboardCard title="Здоровье склада" subtitle="Доля ликвидного товара" className="h-[250px]" isDark={isDark}>
            <div className="h-full p-4">
              <GaugeChart data={stockHealth} isDark={isDark} colors={['#10B981']} />
            </div>
          </DashboardCard>
          
          <DashboardCard title="Категории" subtitle="По стоимости" className="h-[300px]" isDark={isDark}>
            <div className="h-full p-4">
              <DonutChart data={categories} isDark={isDark} />
            </div>
          </DashboardCard>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <DashboardCard title="Оборачиваемость" subtitle="Динамика (раз/год)" className="h-[300px]" isDark={isDark}>
            <div className="h-full p-4">
              <SimpleBarChart data={turnoverData} isDark={isDark} colors={['#8B5CF6']} />
            </div>
          </DashboardCard>

          <DashboardCard title="Критические остатки" subtitle="Заказать срочно" isDark={isDark} icon={Settings}>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className={cn('border-b text-xs uppercase', isDark ? 'border-gray-800 text-gray-400' : 'border-gray-100 text-gray-500')}>
                    <th className="px-6 py-3 text-left">Артикул</th>
                    <th className="px-6 py-3 text-left">Название</th>
                    <th className="px-6 py-3 text-center">Остаток</th>
                    <th className="px-6 py-3 text-center">Мин.</th>
                    <th className="px-6 py-3 text-center">Статус</th>
                  </tr>
                </thead>
                <tbody className={cn(isDark ? 'text-gray-300' : 'text-gray-600')}>
                  {[
                    { code: 'FIL-2023-OIL', name: 'Фильтр масляный GM', stock: 5, min: 20, status: 'Критично' },
                    { code: 'BRK-PAD-FR', name: 'Колодки передние Spark', stock: 8, min: 15, status: 'Внимание' },
                    { code: 'OIL-5W30-GM', name: 'Масло GM 5W30 1L', stock: 12, min: 50, status: 'Критично' },
                    { code: 'BLT-TMG-NEX', name: 'Ремень ГРМ Nexia 3', stock: 3, min: 10, status: 'Критично' },
                  ].map((row, i) => (
                    <tr key={i} className={cn('border-b last:border-0', isDark ? 'border-gray-800' : 'border-gray-50')}>
                      <td className="px-6 py-4 font-mono text-xs opacity-70">{row.code}</td>
                      <td className="px-6 py-4 font-medium">{row.name}</td>
                      <td className="px-6 py-4 text-center font-bold">{row.stock}</td>
                      <td className="px-6 py-4 text-center text-gray-500">{row.min}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={cn('px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1', 
                          row.status === 'Критично' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                        )}>
                          <AlertTriangle size={10} /> {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  );
}
