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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
          <FileQuestion className="w-8 h-8 text-purple-600 dark:text-purple-400" />
        </div>
        
        <h1 className="text-6xl font-bold text-purple-600 dark:text-purple-400 mb-2">
          404
        </h1>
        
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Страница не найдена
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Запрашиваемая страница не существует или была перемещена.
        </p>
        
        <div className="flex gap-3 justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <Home size={16} />
            На главную
          </Link>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg transition-colors"
          >
            <ArrowLeft size={16} />
            Назад
          </button>
        </div>
      </div>
    </div>
  );
}
