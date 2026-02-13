"use client";

import React from 'react';
import { Calendar, Wrench, DollarSign, Star, Clock } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { DashboardCard } from '../components/DashboardCard';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ServiceTabProps {
  isDark: boolean;
}

export function ServiceTab({ isDark }: ServiceTabProps) {
  const stats = [
    { title: 'Записей сегодня', value: '42', icon: Calendar, color: '#3B82F6', trend: 10 },
    { title: 'В работе', value: '15', icon: Wrench, color: '#F59E0B', trend: -2 },
    { title: 'Выручка', value: '18.5', suffix: ' млн', icon: DollarSign, color: '#10B981', trend: 15 },
    { title: 'NPS', value: '4.8', icon: Star, color: '#8B5CF6', trend: 0.2 },
  ];

  const activeOrders = [
    { id: 'ORD-001', car: 'Chevrolet Malibu 2', service: 'ТО-3 (45,000)', status: 'В работе', master: 'Алиев Б.', time: '09:00', progress: 65 },
    { id: 'ORD-002', car: 'Chevrolet Tracker', service: 'Замена колодок', status: 'Ожидание', master: 'Валиев С.', time: '10:30', progress: 0 },
    { id: 'ORD-003', car: 'Kia K5', service: 'Диагностика ходовой', status: 'В работе', master: 'Каримов Д.', time: '11:00', progress: 20 },
    { id: 'ORD-004', car: 'Chevrolet Onix', service: 'Замена масла', status: 'Готово', master: 'Алиев Б.', time: '08:30', progress: 100 },
  ];

  const utilization = [
    { label: 'Подъемник 1', progress: 85, color: 'bg-red-500' },
    { label: 'Подъемник 2', progress: 45, color: 'bg-green-500' },
    { label: 'Подъемник 3', progress: 60, color: 'bg-amber-500' },
    { label: 'Электрик', progress: 90, color: 'bg-red-500' },
    { label: 'Развал-схождение', progress: 30, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} isDark={isDark} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard title="Активные заказы" subtitle="Текущий статус работ" className="lg:col-span-2" isDark={isDark} icon={Wrench}>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={cn('border-b text-xs uppercase', isDark ? 'border-gray-800 text-gray-400' : 'border-gray-100 text-gray-500')}>
                  <th className="px-6 py-3 text-left">Заказ / Авто</th>
                  <th className="px-6 py-3 text-left">Услуга</th>
                  <th className="px-6 py-3 text-left">Мастер</th>
                  <th className="px-6 py-3 text-center">Время</th>
                  <th className="px-6 py-3 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className={cn(isDark ? 'text-gray-300' : 'text-gray-600')}>
                {activeOrders.map((row, i) => (
                  <tr key={i} className={cn('border-b last:border-0', isDark ? 'border-gray-800' : 'border-gray-50')}>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-mono text-xs opacity-70 mb-1">{row.id}</span>
                        <span className={cn("font-medium", isDark ? "text-white" : "text-gray-900")}>{row.car}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{row.service}</td>
                    <td className="px-6 py-4">{row.master}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1 text-xs">
                        <Clock size={12} /> {row.time}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-center gap-2">
                        <span className={cn('px-2 py-1 rounded-full text-xs font-medium w-full text-center', 
                          row.status === 'В работе' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' : 
                          row.status === 'Готово' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                        )}>{row.status}</span>
                        <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full", 
                              row.status === 'Готово' ? "bg-green-500" : row.status === 'В работе' ? "bg-blue-500" : "bg-amber-500"
                            )} 
                            style={{ width: `${row.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>

        <DashboardCard title="Загрузка постов" subtitle="Текущая утилизация" isDark={isDark}>
          <div className="p-6 space-y-6">
            {utilization.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className={cn("font-medium", isDark ? 'text-gray-300' : 'text-gray-700')}>{item.label}</span>
                  <span className={cn("font-bold", isDark ? 'text-white' : 'text-gray-900')}>{item.progress}%</span>
                </div>
                <div className={cn('h-3 rounded-full', isDark ? 'bg-gray-800' : 'bg-gray-100')}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.progress}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={cn('h-full rounded-full', item.color)} 
                  />
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
