"use client";

import React, { useState, useMemo, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, FileText, TrendingUp, CheckCircle2, RefreshCw, 
  BarChart3, PieChart as PieChartIcon, AlertCircle, Clock, Truck, Bookmark 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { apiClient } from '@/lib/api/client';
import { LoadingSpinner } from '@/components/ui';
import { DateRangePicker, type DateRange } from '@/components/ui/date-range-picker';
import { StatCard } from '../components/StatCard';
import { DashboardCard } from '../components/DashboardCard';
import { ModelCard } from '../components/ModelCard';
import { DonutChart } from '../components/Charts';

// Types (You might want to move these to a separate types file if used elsewhere)
interface ContractState {
  rownum: number;
  model: string;
  state_new: number;
  state_waiting: number;
  state_complete: number;
  state_moving: number;
  state_reserved: number;
  state_binding: number;
  state_booked: number;
  total_count: number;
}

interface ContractStateTotals {
  new_total: number;
  wait_total: number;
  complete_total: number;
  move_total: number;
  reserve_total: number;
  binding_total: number;
  booked_total: number;
  total_count: number;
}

interface StockCount {
  model: string;
  stock: number;
  image?: string;
  state_brak?: number;
  state_free?: number;
  state_bron?: number;
  state_reserved?: number;
  state_cancel?: number;
  state_promotion?: number;
  state_drive?: number;
  state_moving?: number;
  state_freezen?: number;
  total_count?: number;
  rownum?: number;
}

interface StockCountTotals {
  brak_total?: number;
  free_total?: number;
  bron_total?: number;
  reserve_total?: number;
  cancel_total?: number;
  promotion_total?: number;
  drive_total?: number;
  moving_total?: number;
  freezen_total?: number;
  total_count?: number;
}

interface ModelCount {
  model: string;
  image?: string;
  state_new?: number;
  realization?: number;
}

interface ModelCountTotals {
  new_total?: number;
  realiz_total?: number;
}

interface SalesTabProps {
  type: 'retail' | 'wholesale' | 'third';
  isDark: boolean;
}

const CHART_COLORS = [
  '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
  '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
];

export function SalesTab({ type, isDark }: SalesTabProps) {
  const today = new Date();
  const [newDateRange, setNewDateRange] = useState<DateRange | undefined>({ from: today, to: today });
  const [realDateRange, setRealDateRange] = useState<DateRange | undefined>({ from: today, to: today });

  const formatDateForApi = (date: Date | undefined) => {
    if (!date) return '';
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
  };

  const endpoints = useMemo(() => {
    const suffix = type === 'retail' ? '' : type === 'wholesale' ? '_wholesale' : '_third';
    return {
      contractStates: `core/intro/dashsavdo&contract_states${suffix}`,
      stockCount: type === 'retail' ? 'core/intro/dashsavdo&stock_count' : type === 'third' ? 'core/intro/dashsavdo&stock_states_third' : null,
      newStates: `core/intro/dashsavdo&new_states${suffix}`,
      contractCount: `core/intro/dashsavdo&contract_count${suffix}`,
    };
  }, [type]);

  // Queries
  const stockQuery = useQuery({
    queryKey: ['sales-dashboard', type, 'stock'],
    queryFn: async () => {
      if (!endpoints.stockCount) return [];
      const response = await apiClient.post<any>(endpoints.stockCount, {});
      const values = Object.values(response);
      if (type === 'third') {
         const totals = values.pop() as StockCountTotals;
         const data = values as StockCount[];
         return { data, totals };
      }
      return values as StockCount[];
    },
    enabled: !!endpoints.stockCount,
  });

  const contractStatesQuery = useQuery({
    queryKey: ['sales-dashboard', type, 'contract-states'],
    queryFn: async () => {
      const response = await apiClient.post<any>(endpoints.contractStates, {});
      const values = Object.values(response);
      const totals = values.pop() as ContractStateTotals;
      const data = values as ContractState[];
      return { data, totals };
    },
  });

  const newStatesQuery = useQuery({
    queryKey: ['sales-dashboard', type, 'new-states', newDateRange],
    queryFn: async () => {
      const response = await apiClient.post<any>(
        endpoints.newStates,
        {
          begin_date: formatDateForApi(newDateRange?.from),
          end_date: formatDateForApi(newDateRange?.to || newDateRange?.from),
        }
      );
      const values = Object.values(response);
      const totals = values.pop() as ModelCountTotals;
      const data = values as ModelCount[];
      return { data, totals };
    },
  });

  const contractCountQuery = useQuery({
    queryKey: ['sales-dashboard', type, 'contract-count', realDateRange],
    queryFn: async () => {
      const response = await apiClient.post<any>(
        endpoints.contractCount,
        {
          begin_date: formatDateForApi(realDateRange?.from),
          end_date: formatDateForApi(realDateRange?.to || realDateRange?.from),
        }
      );
      const values = Object.values(response);
      const totals = values.pop() as ModelCountTotals;
      const data = values as ModelCount[];
      return { data, totals };
    },
  });

  // Computed Values
  const totalContracts = contractStatesQuery.data?.totals?.total_count || 0;
  const totalNew = newStatesQuery.data?.totals?.new_total || 0;
  const totalRealized = contractCountQuery.data?.totals?.realiz_total || 0;
  
  const pieChartData = useMemo(() => {
    if (type !== 'retail' || !Array.isArray(stockQuery.data)) return [];
    return stockQuery.data.map((item: any, index: number) => ({
      name: item.model,
      value: Number(item.stock),
      color: CHART_COLORS[index % CHART_COLORS.length],
    }));
  }, [stockQuery.data, type]);

  const totalStock = useMemo(() => {
    if (type === 'retail' && Array.isArray(stockQuery.data)) {
        return stockQuery.data.reduce((sum: number, item: any) => sum + Number(item.stock || 0), 0);
    }
    if (type === 'third' && stockQuery.data && 'totals' in stockQuery.data) {
        return (stockQuery.data.totals as StockCountTotals)?.total_count || 0;
    }
    return 0;
  }, [stockQuery.data, type]);

  const handleRefresh = useCallback(() => {
    stockQuery.refetch();
    contractStatesQuery.refetch();
    newStatesQuery.refetch();
    contractCountQuery.refetch();
  }, [stockQuery, contractStatesQuery, newStatesQuery, contractCountQuery]);

  const isLoading = stockQuery.isLoading || contractStatesQuery.isLoading;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {type !== 'wholesale' && (
          <StatCard title="Всего на складе" value={totalStock} icon={Package} color="#8B5CF6" isDark={isDark} />
        )}
        <StatCard title="Активные контракты" value={totalContracts} icon={FileText} color="#3B82F6" isDark={isDark} delay={0.1} />
        <StatCard title="Новые заявки" value={totalNew} icon={TrendingUp} trend={12} color="#10B981" isDark={isDark} delay={0.2} />
        <StatCard title="Реализовано" value={totalRealized} icon={CheckCircle2} trend={8} color="#F59E0B" isDark={isDark} delay={0.3} />
      </div>

      <div className="flex justify-end">
        <button onClick={handleRefresh} className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all shadow-sm', isDark ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50')}>
          <RefreshCw size={16} className={cn(isLoading && 'animate-spin')} />
          Обновить
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Contract States Table */}
        <DashboardCard 
          title="Информация о контрактах" 
          subtitle="Статусы по моделям" 
          icon={BarChart3} 
          iconColor="text-blue-500"
          className="xl:col-span-2"
          isDark={isDark}
        >
          <div className="p-0 overflow-x-auto">
            {isLoading ? <div className="h-64 flex items-center justify-center"><LoadingSpinner /></div> : (
              <table className="w-full text-sm">
                <thead>
                  <tr className={cn('border-b text-xs uppercase', isDark ? 'border-gray-800 text-gray-400' : 'border-gray-100 text-gray-500')}>
                    <th className="px-4 py-3 text-left">#</th>
                    <th className="px-4 py-3 text-left">Модель</th>
                    <th className="px-4 py-3 text-center text-blue-500">Новый</th>
                    <th className="px-4 py-3 text-center text-amber-500">Ожид.</th>
                    <th className="px-4 py-3 text-center text-emerald-500">Распр.</th>
                    <th className="px-4 py-3 text-center text-indigo-500">В пути</th>
                    <th className="px-4 py-3 text-center text-pink-500">Дилер</th>
                    <th className="px-4 py-3 text-center text-orange-500">Бронь</th>
                    <th className="px-4 py-3 text-right font-bold">Итого</th>
                  </tr>
                </thead>
                <tbody className={cn(isDark ? 'text-gray-300' : 'text-gray-600')}>
                  {contractStatesQuery.data?.data.map((row) => (
                    <tr key={row.rownum} className={cn('border-b last:border-0 hover:bg-opacity-50 transition-colors', isDark ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-50 hover:bg-gray-50')}>
                      <td className="px-4 py-3">{row.rownum}</td>
                      <td className={cn("px-4 py-3 font-medium", isDark ? "text-white" : "text-gray-900")}>{row.model}</td>
                      <td className="px-4 py-3 text-center">{row.state_new || '-'}</td>
                      <td className="px-4 py-3 text-center">{row.state_waiting || '-'}</td>
                      <td className="px-4 py-3 text-center">{row.state_complete || '-'}</td>
                      <td className="px-4 py-3 text-center">{row.state_moving || '-'}</td>
                      <td className="px-4 py-3 text-center">{row.state_reserved || '-'}</td>
                      <td className="px-4 py-3 text-center">{row.state_booked || '-'}</td>
                      <td className={cn("px-4 py-3 text-right font-bold", isDark ? "text-white" : "text-gray-900")}>{row.total_count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </DashboardCard>

        {/* Stock Chart (Retail) */}
        {type === 'retail' && (
          <DashboardCard title="Остаток у дилера" subtitle="Распределение" icon={PieChartIcon} iconColor="text-purple-500" isDark={isDark}>
            <div className="h-[350px] p-4">
              <DonutChart data={pieChartData} isDark={isDark} />
            </div>
          </DashboardCard>
        )}
      </div>

      {/* Third Tab Detailed Stock Table */}
      {type === 'third' && stockQuery.data && 'data' in stockQuery.data && (
        <DashboardCard title="Детализация склада" icon={Package} isDark={isDark}>
          <div className="overflow-x-auto p-0">
             <table className="w-full text-sm">
                <thead>
                   <tr className={cn('border-b text-xs uppercase', isDark ? 'border-gray-800 text-gray-400' : 'border-gray-100 text-gray-500')}>
                      <th className="px-4 py-3 text-left">Модель</th>
                      <th className="px-4 py-3 text-center">Свободно</th>
                      <th className="px-4 py-3 text-center">Бронь</th>
                      <th className="px-4 py-3 text-center">В пути</th>
                      <th className="px-4 py-3 text-right font-bold">Итого</th>
                   </tr>
                </thead>
                <tbody className={cn(isDark ? 'text-gray-300' : 'text-gray-600')}>
                   {(stockQuery.data.data as StockCount[]).map((row, idx) => (
                      <tr key={idx} className={cn('border-b last:border-0 hover:bg-opacity-50 transition-colors', isDark ? 'border-gray-800 hover:bg-gray-800' : 'border-gray-50 hover:bg-gray-50')}>
                         <td className={cn("px-4 py-3 font-medium", isDark ? "text-white" : "text-gray-900")}>{row.model}</td>
                         <td className="px-4 py-3 text-center">{row.state_free}</td>
                         <td className="px-4 py-3 text-center">{row.state_bron}</td>
                         <td className="px-4 py-3 text-center">{row.state_moving}</td>
                         <td className="px-4 py-3 text-right font-bold">{row.total_count}</td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </DashboardCard>
      )}

      {/* Cards Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard 
          title="Новые контракты" 
          subtitle="Динамика поступлений" 
          icon={TrendingUp} 
          iconColor="text-green-500" 
          isDark={isDark}
          action={<DateRangePicker value={newDateRange} onChange={setNewDateRange} size="sm" className="w-60" />}
        >
          <div className="p-4 h-[400px] overflow-y-auto custom-scrollbar">
            {newStatesQuery.isLoading ? <div className="h-full flex items-center justify-center"><LoadingSpinner /></div> : (
              <div className="space-y-1">
                {newStatesQuery.data?.data.map((item, i) => (
                  <ModelCard 
                    key={i} 
                    model={item.model} 
                    image={item.image} 
                    value={item.state_new || 0} 
                    label="новых контрактов" 
                    color="#10B981" 
                    isDark={isDark} 
                    index={i} 
                  />
                ))}
              </div>
            )}
          </div>
        </DashboardCard>

        <DashboardCard 
          title="Реализация" 
          subtitle="Выданные автомобили" 
          icon={CheckCircle2} 
          iconColor="text-amber-500" 
          isDark={isDark}
          action={<DateRangePicker value={realDateRange} onChange={setRealDateRange} size="sm" className="w-60" />}
        >
          <div className="p-4 h-[400px] overflow-y-auto custom-scrollbar">
            {contractCountQuery.isLoading ? <div className="h-full flex items-center justify-center"><LoadingSpinner /></div> : (
              <div className="space-y-1">
                {contractCountQuery.data?.data.map((item, i) => (
                  <ModelCard 
                    key={i} 
                    model={item.model} 
                    image={item.image} 
                    value={item.realization || 0} 
                    label="реализовано" 
                    color="#F59E0B" 
                    isDark={isDark} 
                    index={i} 
                  />
                ))}
              </div>
            )}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
