"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/components/layout/AuthContext';
import { useToast } from '@/components/layout/Toast';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiFileText, FiBriefcase, FiCalendar, FiUserCheck } from 'react-icons/fi';

export default function SignUp() {
  const router = useRouter();
  const { refetch } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    description: '',
    experience: '',
    age: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }
    if (form.password.length < 6) {
      showToast('Password must be at least 6 characters.', 'warning');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          fullName: form.fullName,
          description: form.description,
          experience: form.experience,
          age: form.age,
        }),
        credentials: 'include',
      });
      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || 'Signup failed. Please try again.', 'error');
        return;
      }

      await refetch();
      showToast(`Account created! Welcome to FrozenIgfMart, ${data.user?.name}! 🎉`, 'success');
      router.push('/');
    } catch {
      showToast('Network error. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 focus:border-[#00c2cb]/40 transition-all';
  const labelClass = 'block text-sm font-semibold text-slate-300 mb-1.5';
  const iconClass = 'absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4';

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-[#071625] via-[#0B1E30] to-[#0f2d47] py-12 justify-center">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#00c2cb]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-96 h-96 bg-[#00c2cb]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 max-w-2xl animate-fade-up">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <span className="text-2xl font-bold text-white">
            Frozen<span className="text-[#00c2cb]">IgfMart</span>
          </span>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Create Your Account</h1>
            <p className="text-slate-400">Join the global frozen food B2B marketplace</p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Row: username + fullName */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Username</label>
                <div className="relative">
                  <FiUser className={iconClass} />
                  <input
                    id="signup-username"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={`${inputClass} pl-10`}
                    placeholder="johndoe"
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Full Name</label>
                <div className="relative">
                  <FiUserCheck className={iconClass} />
                  <input
                    id="signup-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    className={`${inputClass} pl-10`}
                    placeholder="John Doe"
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>Email Address</label>
              <div className="relative">
                <FiMail className={iconClass} />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={`${inputClass} pl-10`}
                  placeholder="john@company.com"
                />
              </div>
            </div>

            {/* Row: Password + Confirm */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Password</label>
                <div className="relative">
                  <FiLock className={iconClass} />
                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={handleChange}
                    className={`${inputClass} pl-10 pr-10`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className={labelClass}>Confirm Password</label>
                <div className="relative">
                  <FiLock className={iconClass} />
                  <input
                    id="signup-confirm-password"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    required
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className={`${inputClass} pl-10 pr-10`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showConfirm ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Row: Age + Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Age</label>
                <div className="relative">
                  <FiCalendar className={iconClass} />
                  <input
                    id="signup-age"
                    name="age"
                    type="number"
                    min={16}
                    max={100}
                    required
                    value={form.age}
                    onChange={handleChange}
                    className={`${inputClass} pl-10`}
                    placeholder="e.g. 30"
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Industry Experience</label>
                <div className="relative">
                  <FiBriefcase className={iconClass} />
                  <input
                    id="signup-experience"
                    name="experience"
                    type="text"
                    value={form.experience}
                    onChange={handleChange}
                    className={`${inputClass} pl-10`}
                    placeholder="e.g. 5 years in frozen foods"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>About You / Company Description</label>
              <div className="relative">
                <FiFileText className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
                <textarea
                  id="signup-description"
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  className={`${inputClass} pl-10 resize-none`}
                  placeholder="Brief description of yourself or your company…"
                />
              </div>
            </div>

            <button
              id="signup-submit"
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#00c2cb] to-[#0097a7] hover:from-[#00a4ac] hover:to-[#007b88] text-[#0B1E30] font-bold py-3 px-4 rounded-lg transition-all mt-2 shadow-lg shadow-[#00c2cb]/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-[#0B1E30]/40 border-t-[#0B1E30] rounded-full animate-spin" /> Creating account…</>
              ) : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/login" className="text-[#00c2cb] font-bold hover:underline">Log In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
