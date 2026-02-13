"use client";

import React from 'react';
import { 
  PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
  BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  AreaChart as ReAreaChart, Area,
  RadialBarChart, RadialBar,
  FunnelChart, Funnel, LabelList
} from 'recharts';
import { useThemeStore } from '@/stores/theme';

interface ChartProps {
  data: any[];
  isDark: boolean;
  colors?: string[];
  dataKey?: string;
  categoryKey?: string;
}

const DEFAULT_COLORS = [
  '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
  '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
];

export function DonutChart({ data, isDark, colors = DEFAULT_COLORS, dataKey = 'value', categoryKey = 'name' }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RePieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey={dataKey}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color || colors[index % colors.length]} strokeWidth={0} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: isDark ? '#1f2937' : '#ffffff', 
            borderColor: isDark ? '#374151' : '#e5e7eb',
            borderRadius: '0.5rem',
            color: isDark ? '#f3f4f6' : '#111827'
          }} 
          itemStyle={{ color: isDark ? '#f3f4f6' : '#111827' }}
        />
        <Legend 
          layout="vertical" 
          verticalAlign="middle" 
          align="right"
          wrapperStyle={{ fontSize: '12px', color: isDark ? '#9ca3af' : '#4b5563' }}
        />
      </RePieChart>
    </ResponsiveContainer>
  );
}

export function SimpleBarChart({ data, isDark, colors = DEFAULT_COLORS, dataKey = 'value', categoryKey = 'name' }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ReBarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} vertical={false} />
        <XAxis 
          dataKey={categoryKey} 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} 
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} 
        />
        <Tooltip 
          cursor={{ fill: isDark ? '#374151' : '#f3f4f6', opacity: 0.4 }}
          contentStyle={{ 
            backgroundColor: isDark ? '#1f2937' : '#ffffff', 
            borderColor: isDark ? '#374151' : '#e5e7eb',
            borderRadius: '0.5rem'
          }}
        />
        <Bar dataKey={dataKey} radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color || colors[index % colors.length]} />
          ))}
        </Bar>
      </ReBarChart>
    </ResponsiveContainer>
  );
}

export function TrendAreaChart({ data, isDark, colors = DEFAULT_COLORS, dataKey = 'value', categoryKey = 'name' }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ReAreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colors[0]} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={colors[0]} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} vertical={false} />
        <XAxis 
          dataKey={categoryKey} 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} 
          dy={10}
        />
        <YAxis hide />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: isDark ? '#1f2937' : '#ffffff', 
            borderColor: isDark ? '#374151' : '#e5e7eb',
            borderRadius: '0.5rem'
          }}
        />
        <Area type="monotone" dataKey={dataKey} stroke={colors[0]} fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
      </ReAreaChart>
    </ResponsiveContainer>
  );
}

export function GaugeChart({ data, isDark, colors = DEFAULT_COLORS }: ChartProps) {
  // Expects data[0].value as percentage (0-100)
  const value = data[0]?.value || 0;
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadialBarChart 
        cx="50%" 
        cy="50%" 
        innerRadius="70%" 
        outerRadius="100%" 
        barSize={20} 
        data={[{ name: 'max', value: 100, fill: isDark ? '#374151' : '#e5e7eb' }, { name: 'value', value: value, fill: colors[0] }]} 
        startAngle={180} 
        endAngle={0}
      >
        <RadialBar
          background
          dataKey="value"
          cornerRadius={10}
        />
        <text 
          x="50%" 
          y="50%" 
          textAnchor="middle" 
          dominantBaseline="middle" 
          className="text-2xl font-bold"
          fill={isDark ? '#fff' : '#111'}
        >
          {value}%
        </text>
      </RadialBarChart>
    </ResponsiveContainer>
  );
}

export function SalesFunnelChart({ data, isDark, colors = DEFAULT_COLORS }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <FunnelChart>
        <Tooltip />
        <Funnel
          dataKey="value"
          data={data}
          isAnimationActive
        >
          <LabelList position="right" fill={isDark ? '#fff' : '#000'} stroke="none" dataKey="name" />
          {data.map((entry, index) => (
             <Cell key={`cell-${index}`} fill={entry.color || colors[index % colors.length]} />
          ))}
        </Funnel>
      </FunnelChart>
    </ResponsiveContainer>
  );
}
