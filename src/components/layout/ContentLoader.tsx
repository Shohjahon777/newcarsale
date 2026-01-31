'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '@/stores/theme';
import { Loader2 } from 'lucide-react';

export default function ContentLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  useEffect(() => {
    // Short delay for initial content loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`
            fixed inset-0 z-[9999] flex items-center justify-center
            ${isDark ? 'bg-gray-900' : 'bg-white'}
          `}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Loader2 size={48} className="text-purple-500" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
