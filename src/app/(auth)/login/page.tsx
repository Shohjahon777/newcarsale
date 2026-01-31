/**
 * Login Page
 * 
 * Authentication page with the purple design system.
 * Handles user login with backend integration.
 */

'use client';

import { Suspense, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, User, Lock, AlertCircle, Loader2 } from 'lucide-react';

// Context & Stores
import { useAuth } from '@/contexts/AuthContext';
import { useThemeStore } from '@/stores/theme';

// Translations
import { useTranslations, authTranslations } from '@/lib/i18n';

// ============================================================================
// Constants
// ============================================================================

const INPUT_FILTERS = {
  username: /[^a-zA-Z0-9._-]/g,
  password: /[^\x00-\x7F]/g,
} as const;

// ============================================================================
// Sub-components
// ============================================================================

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';
  const t = useTranslations(authTranslations);
  
  const [formData, setFormData] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const expired = searchParams.get('expired') === 'true';

  // Handlers
  const handleUsernameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(INPUT_FILTERS.username, '');
    setFormData(prev => ({ ...prev, login: value }));
  }, []);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(INPUT_FILTERS.password, '');
    setFormData(prev => ({ ...prev, password: value }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!formData.login || !formData.password) {
      setError(t.fillAllFields);
      setIsLoading(false);
      return;
    }

    try {
      await login(formData);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.loginError);
    } finally {
      setIsLoading(false);
    }
  }, [formData, login, router, t]);

  const handlePaste = useCallback((field: 'login' | 'password') => 
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedText = e.clipboardData.getData('text');
      const filter = field === 'login' ? INPUT_FILTERS.username : INPUT_FILTERS.password;
      const filteredText = pastedText.replace(filter, '');
      setFormData(prev => ({ ...prev, [field]: filteredText }));
    }, []);

  return (
    <motion.div 
      className={`${
        isDark 
          ? 'bg-gray-900/60 border-purple-800/30' 
          : 'bg-white/95 border-purple-200'
      } backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-2xl border overflow-hidden relative`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background decorations */}
      <div className={`absolute -right-20 -top-20 w-40 h-40 ${
        isDark ? 'bg-purple-700/20' : 'bg-purple-400/20'
      } rounded-full blur-2xl pointer-events-none`} />
      <div className={`absolute -left-20 -bottom-20 w-40 h-40 ${
        isDark ? 'bg-purple-600/20' : 'bg-purple-300/20'
      } rounded-full blur-2xl pointer-events-none`} />
      
      {/* Logo */}
      <div className="mb-8 flex justify-center">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className={`absolute inset-0 ${
            isDark 
              ? 'bg-gradient-to-tr from-purple-600 to-purple-800' 
              : 'bg-gradient-to-tr from-purple-500 to-purple-700'
          } rounded-xl rotate-45`} />
          <svg 
            className="relative z-10" 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none"
          >
            <path 
              d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81V16.18C2 19.83 4.17 22 7.81 22H16.18C19.82 22 21.99 19.83 21.99 16.19V7.81C22 4.17 19.83 2 16.19 2Z" 
              stroke="white" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M7 10C7 8.89543 7.89543 8 9 8H15C16.1046 8 17 8.89543 17 10V14C17 15.1046 16.1046 16 15 16H9C7.89543 16 7 15.1046 7 14V10Z" 
              stroke="white" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path d="M10 11.5H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 14H12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className={`text-2xl font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-1`}>
          {t.loginTitle}
        </h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
          {t.loginSubtitle}
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Session expired warning */}
        <AnimatePresence>
          {expired && (
            <motion.div 
              className={`py-3 px-4 ${
                isDark 
                  ? 'bg-yellow-900/20 border-yellow-800/30 text-yellow-400' 
                  : 'bg-yellow-50 border-yellow-200 text-yellow-700'
              } border rounded-xl text-sm flex items-start`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <AlertCircle className="mr-2 flex-shrink-0 mt-0.5" size={18} />
              <span>{t.sessionExpired}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div 
              className={`py-3 px-4 ${
                isDark 
                  ? 'bg-red-900/20 border-red-800/30 text-red-400' 
                  : 'bg-red-50 border-red-200 text-red-700'
              } border rounded-xl text-sm flex items-start`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <AlertCircle className="mr-2 flex-shrink-0 mt-0.5" size={18} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Username field */}
        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User size={18} className={isDark ? 'text-purple-400' : 'text-purple-600'} />
            </div>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              disabled={isLoading}
              className={`block w-full pl-12 pr-4 py-3.5 ${
                isDark 
                  ? 'bg-gray-800/50 border-purple-700/50 text-gray-100 placeholder-gray-400 focus:ring-purple-600/50 focus:border-purple-600' 
                  : 'bg-white border-purple-300 text-gray-900 placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500'
              } border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 disabled:opacity-50`}
              placeholder={t.usernamePlaceholder}
              value={formData.login}
              onChange={handleUsernameChange}
              onPaste={handlePaste('login')}
            />
          </div>
        </div>
        
        {/* Password field */}
        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock size={18} className={isDark ? 'text-purple-400' : 'text-purple-600'} />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              disabled={isLoading}
              className={`block w-full pl-12 pr-12 py-3.5 ${
                isDark 
                  ? 'bg-gray-800/50 border-purple-700/50 text-gray-100 placeholder-gray-400 focus:ring-purple-600/50 focus:border-purple-600' 
                  : 'bg-white border-purple-300 text-gray-900 placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500'
              } border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 disabled:opacity-50`}
              placeholder={t.passwordPlaceholder}
              value={formData.password}
              onChange={handlePasswordChange}
              onPaste={handlePaste('password')}
            />
            <button
              type="button"
              className={`absolute inset-y-0 right-0 pr-3 flex items-center ${
                isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'
              } transition-colors`}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <p className={`mt-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {t.usernameHint}
          </p>
        </div>
        
        {/* Remember me checkbox */}
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className={`h-4 w-4 rounded ${
              isDark 
                ? 'bg-gray-800 border-purple-700 text-purple-600 focus:ring-purple-600/50' 
                : 'bg-white border-purple-300 text-purple-600 focus:ring-purple-500'
            }`}
          />
          <label htmlFor="remember-me" className={`ml-2 block text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {t.rememberMe}
          </label>
        </div>
        
        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isLoading}
          className={`relative w-full flex justify-center items-center py-3 px-4 mt-6 rounded-xl text-white font-medium ${
            isDark 
              ? 'bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900' 
              : 'bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800'
          } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-70 transition-all duration-200 overflow-hidden group`}
          whileHover={{ scale: isLoading ? 1 : 1.02 }}
          whileTap={{ scale: isLoading ? 1 : 0.98 }}
        >
          <span className="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-30 transition-opacity" />
          
          {isLoading ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              {t.loggingIn}
            </>
          ) : (
            t.loginButton
          )}
        </motion.button>
      </form>
      
      <p className={`text-center ${isDark ? 'text-gray-500' : 'text-gray-400'} text-xs mt-6`}>
        {t.footer}
      </p>
    </motion.div>
  );
}

// ============================================================================
// Page Component
// ============================================================================

export default function LoginPage() {
  const { mode } = useThemeStore();
  const isDark = mode === 'dark';

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen overflow-hidden relative ${isDark ? 'dark' : ''}`}>
      {/* Background gradient */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-900 via-purple-900/20 to-black' 
          : 'bg-gradient-to-br from-purple-50 via-white to-purple-100'
      } -z-10`} />
      
      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden -z-5 pointer-events-none">
        <div className={`absolute top-[10%] right-[20%] w-64 h-64 ${
          isDark ? 'bg-purple-800/20' : 'bg-purple-500/10'
        } rounded-full blur-3xl`} />
        <div className={`absolute bottom-[30%] left-[10%] w-72 h-72 ${
          isDark ? 'bg-purple-700/15' : 'bg-purple-400/10'
        } rounded-full blur-3xl`} />
        <div className={`absolute top-[40%] left-[25%] w-80 h-80 ${
          isDark ? 'bg-purple-600/10' : 'bg-purple-300/10'
        } rounded-full blur-3xl`} />
      </div>
      
      <div className="w-full max-w-md px-4 z-10">
        <Suspense fallback={
          <div className={`
            ${isDark ? 'bg-gray-900/60' : 'bg-white/95'} 
            backdrop-blur-md p-8 rounded-3xl shadow-2xl border 
            ${isDark ? 'border-purple-800/30' : 'border-purple-200'}
            flex justify-center items-center min-h-[400px]
          `}>
            <Loader2 className="animate-spin text-purple-600" size={32} />
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
