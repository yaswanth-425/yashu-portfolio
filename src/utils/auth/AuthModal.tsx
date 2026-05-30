'use client';

import React, { useEffect } from 'react';
import { useAuthModal, useAuthStore } from './store';
import { useAuth } from './useAuth';

import { X } from 'lucide-react';

export { useAuthModal } from './store';

export const AuthModal = () => {
  const { auth } = useAuthStore();
  const { isOpen, mode, close } = useAuthModal();
  const { setAuth, initiate } = useAuth();

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  // Lock scroll while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen || auth) return null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

   

    // Fetch session token and store
    try {
      const res = await fetch('/api/auth/token');
      if (res.ok) {
        const data = await res.json() as { jwt: string; user: { id: string; email: string; name: string } };
        setAuth({ jwt: data.jwt, user: { ...data.user, image: '' } });
      }
    } catch {}

    setLoading(false);
    close();
    initiate();
  };

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="relative w-full max-w-[420px] rounded-2xl bg-[#0e0e0e] border border-white/[0.08] p-8 shadow-2xl">
        <button
          onClick={close}
          className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-serif text-2xl font-light mb-1">
          {mode === 'signin' ? 'Welcome back' : 'Create account'}
        </h2>
        <p className="text-sm text-white/45 mb-7">
          {mode === 'signin' ? 'Sign in to continue' : 'Get started for free'}
        </p>

        <form onSubmit={(e) => { void onSubmit(e); }} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-[13px] text-white/60">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:border-violet-400/50 transition-colors"
              placeholder="you@example.com"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-[13px] text-white/60">
            Password
            <input
              type="password"
              required
              minLength={mode === 'signup' ? 8 : 1}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:border-violet-400/50 transition-colors"
              placeholder="••••••••"
            />
          </label>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-[13px] text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 rounded-xl bg-white text-black py-3 text-[13px] font-medium uppercase tracking-[0.1em] hover:bg-white/90 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Please wait…' : mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-5 text-center text-[13px] text-white/40">
          {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => useAuthModal.setState({ mode: mode === 'signin' ? 'signup' : 'signin' })}
            className="text-violet-300 hover:text-violet-200 transition-colors"
          >
            {mode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
