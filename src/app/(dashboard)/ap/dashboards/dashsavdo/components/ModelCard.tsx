"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Car } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModelCardProps {
  model: string;
  image?: string;
  value: number;
  label: string;
  color: string;
  isDark: boolean;
  index: number;
}

export function ModelCard({ model, image, value, label, color, isDark, index }: ModelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.02, x: 4 }}
      className={cn(
        'flex items-center gap-4 p-3 rounded-xl border mb-3 last:mb-0',
        'transition-all duration-200 cursor-pointer',
        isDark ? 'bg-gray-900/30 border-gray-800 hover:bg-gray-800/50' : 'bg-white border-gray-100 hover:bg-gray-50'
      )}
    >
      <div className={cn('w-14 h-10 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1', isDark ? 'bg-gray-800' : 'bg-gray-50')}>
        {image ? (
          <img
            src={`/api/proxy/core/m$load_image?sha=${image}`}
            alt={model}
            className="w-full h-full object-contain"
            onError={(e) => { (e.target as HTMLImageElement).src = '/images/car-placeholder.png'; }}
          />
        ) : (
          <Car size={20} className={isDark ? 'text-gray-600' : 'text-gray-400'} />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-semibold truncate', isDark ? 'text-white' : 'text-gray-900')}>{model}</p>
        <p className={cn('text-[10px]', isDark ? 'text-gray-400' : 'text-gray-500')}>{label}</p>
      </div>
      
      <div className="text-right">
        <div 
          className="text-lg font-bold tabular-nums" 
          style={{ color: color }}
        >
          {value.toLocaleString()}
        </div>
      </div>
    </motion.div>
  );
}
