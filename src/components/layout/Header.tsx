"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './Toast';
import { FiUser, FiLogOut, FiShield, FiMenu, FiX } from 'react-icons/fi';

export default function Header() {
  const { user, isAdmin, isLoading, refetch } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
      if (res.ok) {
        await refetch();
        showToast('You have been logged out successfully.', 'info');
        router.push('/');
      } else {
        showToast('Logout failed. Please try again.', 'error');
      }
    } catch {
      showToast('An error occurred during logout.', 'error');
    } finally {
      setLoggingOut(false);
    }
  };

  const isAuthenticated = !isLoading && (user !== null || isAdmin);

  return (
    <header className="bg-[#0B1E30] text-white py-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">
            Frozen<span className="text-[#00c2cb]">IgfMart</span>{' '}
            <span className="font-medium text-slate-400 text-base">Since 2000</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-6">
            <Link href="/pricing" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              Pricing
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              How It Works
            </Link>
            <Link href="/about-us" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              About Us
            </Link>
          </nav>

          <div className="flex items-center gap-3 border-l border-slate-600 pl-6">
            {isLoading ? (
              <div className="w-20 h-8 bg-slate-700 rounded-md animate-pulse" />
            ) : isAuthenticated ? (
              <>
                {isAdmin ? (
                  <Link
                    href="/admin/dashboard"
                    className="flex items-center gap-1.5 text-sm font-semibold text-[#00c2cb] hover:text-white transition-colors"
                  >
                    <FiShield className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/admin/dashboard"
                    className="flex items-center gap-1.5 text-sm font-medium hover:text-[#00c2cb] transition-colors"
                    style={{ display: 'none' }}
                    aria-hidden
                  />
                )}
                <div className="flex items-center gap-2 bg-slate-800 rounded-full px-3 py-1.5 border border-slate-700">
                  <FiUser className="w-3.5 h-3.5 text-[#00c2cb]" />
                  <span className="text-sm font-semibold text-white">
                    {isAdmin ? 'Admin' : user?.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-rose-400 transition-colors disabled:opacity-50"
                >
                  <FiLogOut className="w-4 h-4" />
                  {loggingOut ? 'Logging out…' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="text-sm font-semibold bg-white text-[#0B1E30] hover:bg-slate-200 py-2 px-4 rounded-md transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
            <Link
              href="/submit-rfq"
              className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] text-sm font-semibold py-2 px-5 rounded-md transition-colors shadow-sm hidden sm:inline-block"
            >
              Submit RFQ
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0d2035] border-t border-slate-700 px-4 py-4 flex flex-col gap-4">
          <Link href="/pricing" onClick={() => setMobileOpen(false)} className="text-sm font-medium hover:text-[#00c2cb] transition-colors">Pricing</Link>
          <Link href="/how-it-works" onClick={() => setMobileOpen(false)} className="text-sm font-medium hover:text-[#00c2cb] transition-colors">How It Works</Link>
          <Link href="/about-us" onClick={() => setMobileOpen(false)} className="text-sm font-medium hover:text-[#00c2cb] transition-colors">About Us</Link>
          <div className="border-t border-slate-700 pt-4 flex flex-col gap-3">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link href="/admin/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-semibold text-[#00c2cb]">
                    <FiShield className="w-4 h-4" /> Admin Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-2 text-sm text-white font-semibold">
                  <FiUser className="w-4 h-4 text-[#00c2cb]" />
                  {isAdmin ? 'Admin' : user?.name}
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-rose-400 hover:text-rose-300 transition-colors text-left">
                  <FiLogOut className="w-4 h-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="text-sm font-medium hover:text-[#00c2cb] transition-colors">Login</Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)} className="text-sm font-semibold bg-white text-[#0B1E30] py-2 px-4 rounded-md text-center">Sign Up</Link>
              </>
            )}
            <Link href="/submit-rfq" onClick={() => setMobileOpen(false)} className="bg-[#00c2cb] text-[#0B1E30] text-sm font-semibold py-2 px-4 rounded-md text-center">Submit RFQ</Link>
          </div>
        </div>
      )}
    </header>
  );
}
