/**
 * Login Page
 *
 * Clean two-column layout: brand identity left, login form right.
 * Mesh gradient background, glassmorphism cards.
 */

'use client';

import { Suspense, useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye, EyeOff, User, Lock, AlertCircle, Loader2,
  ArrowRight, Play, Car
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

// ============================================================================
// Constants
// ============================================================================

const INPUT_FILTERS = {
  username: /[^a-zA-Z0-9._-]/g,
  password: /[^\x00-\x7F]/g,
} as const;

// ============================================================================
// Mesh Background
// ============================================================================

function MeshBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-[#050816]" />

      {/* Mesh gradient — layered radials */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(at 0% 0%, rgba(59,130,246,0.14) 0%, transparent 50%)',
            'radial-gradient(at 98% 2%, rgba(99,102,241,0.09) 0%, transparent 50%)',
            'radial-gradient(at 100% 100%, rgba(6,182,212,0.11) 0%, transparent 50%)',
            'radial-gradient(at 0% 100%, rgba(59,130,246,0.07) 0%, transparent 50%)',
          ].join(', '),
        }}
      />

      {/* Hexagonal / honeycomb SVG pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hex" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.2)">
            <path
              d="M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="0.5"
            />
            <path
              d="M28 0L28 34L0 50L0 84L28 100L56 84L56 50L28 34"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>

      {/* Accent glow orbs */}
      <div className="absolute top-[-15%] left-[20%] w-[500px] h-[500px] rounded-full bg-blue-600/[0.06] blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] rounded-full bg-indigo-500/[0.05] blur-[100px]" />

      {/* Subtle noise grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

// ============================================================================
// Main Page
// ============================================================================

function LoginPageContent() {
  const router = useRouter();
  const { login, enterDemoMode } = useAuth();

  const [formData, setFormData] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // ── Handlers ──

  const handleUsernameChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setFormData((p) => ({ ...p, login: e.target.value.replace(INPUT_FILTERS.username, '') })),
    [],
  );

  const handlePasswordChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setFormData((p) => ({ ...p, password: e.target.value.replace(INPUT_FILTERS.password, '') })),
    [],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      setIsLoading(true);

      if (!formData.login || !formData.password) {
        setError('Заполните все поля');
        setIsLoading(false);
        return;
      }

      try {
        if (rememberMe)
          localStorage.setItem('savedCredentials', JSON.stringify({ login: formData.login }));
        await login(formData);
        router.push('/ap/intro');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка входа');
      } finally {
        setIsLoading(false);
      }
    },
    [formData, login, router, rememberMe],
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem('savedCredentials');
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData((p) => ({ ...p, login: parsed.login || '' }));
        setRememberMe(true);
      }
    } catch { /* empty */ }
  }, []);

  // ── Render ──

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <MeshBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[860px] grid grid-cols-1 md:grid-cols-2 rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl overflow-hidden shadow-2xl shadow-black/30"
      >
        {/* ─── Left: Brand ─── */}
        <div className="relative p-8 sm:p-10 flex flex-col justify-between overflow-hidden border-b md:border-b-0 md:border-r border-white/[0.04]">
          {/* Mesh tint */}
          <div
            className="absolute inset-0 -z-10 opacity-60"
            style={{
              backgroundImage: [
                'radial-gradient(at 0% 0%, rgba(59,130,246,0.15) 0%, transparent 60%)',
                'radial-gradient(at 100% 100%, rgba(6,182,212,0.10) 0%, transparent 60%)',
              ].join(', '),
            }}
          />

          <div>
            {/* Logo */}
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-600/25 mb-8">
              <Car className="text-white" size={22} />
            </div>

            <h1 className="text-[28px] font-bold text-white tracking-tight leading-tight">
              DealerApps
            </h1>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed max-w-[260px]">
              Единая платформа для управления продажами, сервисом и аналитикой автодилера.
            </p>
          </div>

          {/* Bottom pills */}
          <div className="mt-10 flex items-center gap-2 flex-wrap">
            {['CRM', 'Склад', 'Финансы', 'Сервис'].map((t) => (
              <span
                key={t}
                className="text-[10px] text-gray-500 border border-white/[0.06] rounded-full px-2.5 py-1 bg-white/[0.02]"
              >
                {t}
              </span>
            ))}
          </div>

          <p className="mt-4 text-[10px] text-gray-700">
            &copy; {new Date().getFullYear()} UzAuto&ensp;·&ensp;v2.0
          </p>
        </div>

        {/* ─── Right: Form ─── */}
        <div className="p-8 sm:p-10 flex flex-col">
          <h2 className="text-lg font-semibold text-white tracking-tight">Вход</h2>
          <p className="text-xs text-gray-500 mt-1 mb-7">
            Введите данные, полученные от администратора
          </p>

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-3">
            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="py-2.5 px-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs flex items-center gap-2"
                >
                  <AlertCircle size={14} className="shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Username */}
            <div className="relative group">
              <User
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-400 transition-colors"
              />
              <input
                type="text"
                placeholder="Логин"
                value={formData.login}
                onChange={handleUsernameChange}
                disabled={isLoading}
                autoComplete="username"
                className={cn(
                  'w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all',
                  'bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600',
                  'focus:border-blue-500/40 focus:ring-2 focus:ring-blue-500/10',
                  'disabled:opacity-50',
                )}
              />
            </div>

            {/* Password */}
            <div className="relative group">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-400 transition-colors"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Пароль"
                value={formData.password}
                onChange={handlePasswordChange}
                disabled={isLoading}
                autoComplete="current-password"
                className={cn(
                  'w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all',
                  'bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600',
                  'focus:border-blue-500/40 focus:ring-2 focus:ring-blue-500/10',
                  'disabled:opacity-50',
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Remember */}
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-white/[0.15] bg-white/[0.04] text-blue-600 focus:ring-blue-500/30"
              />
              <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors select-none">
                Запомнить
              </span>
            </label>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              className={cn(
                'w-full py-3 rounded-xl text-sm font-semibold transition-all mt-1',
                'bg-blue-600 text-white shadow-lg shadow-blue-600/20',
                'hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/30',
                'disabled:opacity-60',
              )}
              whileHover={{ scale: isLoading ? 1 : 1.01 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Вход…
                  </>
                ) : (
                  <>
                    Войти
                    <ArrowRight size={16} />
                  </>
                )}
              </span>
            </motion.button>

            {/* Demo */}
            <button
              type="button"
              onClick={enterDemoMode}
              disabled={isLoading}
              className={cn(
                'w-full py-2.5 rounded-xl text-xs font-medium transition-all',
                'text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]',
                'disabled:opacity-60',
              )}
            >
              <span className="flex items-center justify-center gap-1.5">
                <Play size={12} />
                Демо-режим
              </span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

// ============================================================================
// Export
// ============================================================================

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050816] flex items-center justify-center">
          <Loader2 className="animate-spin text-blue-500" size={40} />
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}
