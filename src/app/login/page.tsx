"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/components/layout/AuthContext';
import { useToast } from '@/components/layout/Toast';
import { FiMail, FiLock, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';

export default function Login() {
  const router = useRouter();
  const { refetch } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });
      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || 'Login failed. Please try again.', 'error');
        return;
      }

      await refetch();
      showToast(`Welcome back, ${data.user?.name || (data.isAdmin ? 'Admin' : 'User')}! 👋`, 'success');

      if (data.isAdmin) {
        router.push('/admin/dashboard');
      } else {
        router.push('/');
      }
    } catch {
      showToast('Network error. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-[#071625] via-[#0B1E30] to-[#0f2d47] py-20 justify-center">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#00c2cb]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#00c2cb]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 max-w-md animate-fade-up">
        {/* Logo mark */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 text-white">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00c2cb] to-[#0097a7] flex items-center justify-center shadow-lg shadow-[#00c2cb]/25">
              <FiShield className="w-5 h-5 text-[#0B1E30]" />
            </div>
            <span className="text-2xl font-bold">Frozen<span className="text-[#00c2cb]">IgfMart</span></span>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-slate-400">Log in to your FrozenIgfMart account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 focus:border-[#00c2cb]/40 transition-all"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-semibold text-slate-300">Password</label>
                <Link href="#" className="text-xs text-[#00c2cb] hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg pl-10 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 focus:border-[#00c2cb]/40 transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#00c2cb] to-[#0097a7] hover:from-[#00a4ac] hover:to-[#007b88] text-[#0B1E30] font-bold py-3 px-4 rounded-lg transition-all mt-4 shadow-lg shadow-[#00c2cb]/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-[#0B1E30]/40 border-t-[#0B1E30] rounded-full animate-spin" /> Signing in…</>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-[#00c2cb] font-bold hover:underline">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
