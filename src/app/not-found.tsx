/**
 * Not Found Page (404)
 * 
 * Displayed when a route is not found.
 */

'use client';

import { FileQuestion, Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
      <div className="max-w-md w-full bg-white/70 dark:bg-white/[0.04] backdrop-blur-2xl border border-gray-200/60 dark:border-white/[0.08] rounded-2xl shadow-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center">
          <FileQuestion className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        
        <h1 className="text-6xl font-bold text-blue-600 dark:text-blue-400 mb-2">
          404
        </h1>
        
        <h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
          Страница не найдена
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Запрашиваемая страница не существует или была перемещена.
        </p>
        
        <div className="flex gap-3 justify-center">
          <Link
            href="/ap/intro"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors"
          >
            <Home size={16} />
            На главную
          </Link>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200/80 hover:bg-gray-300 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-gray-800 dark:text-white rounded-xl transition-colors"
          >
            <ArrowLeft size={16} />
            Назад
          </button>
        </div>
      </div>
    </div>
  );
}
