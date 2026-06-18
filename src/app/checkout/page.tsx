"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { useAuth } from '@/components/layout/AuthContext';
import { useToast } from '@/components/layout/Toast';
import { FiCreditCard, FiLock, FiCalendar, FiShield, FiCheckCircle } from 'react-icons/fi';

const PLAN_DETAILS: Record<string, { name: string; price: string; color: string }> = {
  basic: { name: 'Basic', price: '$30/month', color: '#64748b' },
  standard: { name: 'Standard', price: '$50/month', color: '#00c2cb' },
  premium: { name: 'Premium', price: '$100/month', color: '#f59e0b' },
};

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

function formatExpiry(value: string) {
  const raw = value.replace(/\D/g, '').slice(0, 4);
  if (raw.length >= 3) return `${raw.slice(0, 2)}/${raw.slice(2)}`;
  return raw;
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isAdmin, isLoading } = useAuth();
  const { showToast } = useToast();

  const planId = searchParams.get('plan') || 'basic';
  const plan = PLAN_DETAILS[planId] || PLAN_DETAILS.basic;

  const [form, setForm] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isLoading && !user && !isAdmin) {
      showToast('Please log in to proceed with checkout.', 'warning');
      router.push('/login');
    }
  }, [isLoading, user, isAdmin, router, showToast]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (e.target.name === 'cardNumber') val = formatCardNumber(val);
    if (e.target.name === 'expiryDate') val = formatExpiry(val);
    if (e.target.name === 'cvc') val = val.replace(/\D/g, '').slice(0, 4);
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, plan: planId }),
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Checkout failed.', 'error');
        return;
      }
      setDone(true);
      showToast(`🎉 Successfully subscribed to the ${plan.name} plan!`, 'success');
    } catch {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-[#071625] via-[#0B1E30] to-[#0f2d47] items-center justify-center py-20 animate-fade-up">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">You&apos;re All Set!</h1>
          <p className="text-slate-400 mb-2">
            Successfully subscribed to the{' '}
            <span className="text-[#00c2cb] font-bold">{plan.name}</span> plan.
          </p>
          <p className="text-slate-500 text-sm mb-8">Your account has been upgraded. Start enjoying your benefits.</p>
          <button
            onClick={() => router.push('/')}
            className="bg-gradient-to-r from-[#00c2cb] to-[#0097a7] text-[#0B1E30] font-bold py-3 px-8 rounded-xl hover:opacity-90 transition-opacity"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-[#071625] via-[#0B1E30] to-[#0f2d47] py-16 justify-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#00c2cb]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00c2cb]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10 animate-fade-up">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Complete Your Order</h1>
          <p className="text-slate-400">
            You&apos;re subscribing to the{' '}
            <span className="font-bold" style={{ color: plan.color }}>{plan.name}</span>{' '}
            plan at <span className="text-white font-semibold">{plan.price}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 animate-fade-up">
          {/* Card Preview */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center">
            <div
              className="w-full max-w-xs rounded-2xl p-6 shadow-2xl text-white relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0B1E30 0%, #1a3a5c 50%, #0d2d45 100%)',
                border: '1px solid rgba(0,194,203,0.25)',
              }}
            >
              {/* Card shine */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#00c2cb]/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl" />

              <div className="relative flex justify-between items-start mb-8">
                <FiCreditCard className="w-8 h-8 text-[#00c2cb]" />
                <div className="text-right">
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Plan</div>
                  <div className="font-bold" style={{ color: plan.color }}>{plan.name}</div>
                </div>
              </div>

              <div className="relative mb-6">
                <div className="text-sm text-slate-400 mb-1">Card Number</div>
                <div className="text-xl font-mono tracking-widest">
                  {form.cardNumber || '•••• •••• •••• ••••'}
                </div>
              </div>

              <div className="relative flex justify-between items-end">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Cardholder</div>
                  <div className="font-semibold uppercase tracking-wide text-sm">
                    {form.cardholderName || 'YOUR NAME'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 mb-1">Expires</div>
                  <div className="font-mono">{form.expiryDate || 'MM/YY'}</div>
                </div>
              </div>
            </div>

            {/* Security note */}
            <div className="mt-4 flex items-center gap-2 text-slate-500 text-xs">
              <FiLock className="w-3.5 h-3.5" />
              <span>256-bit SSL Encrypted · Test Mode</span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <FiShield className="w-5 h-5 text-[#00c2cb]" />
                <h2 className="text-xl font-bold text-white">Payment Details</h2>
                <span className="ml-auto text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">
                  TEST MODE
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Cardholder Name
                  </label>
                  <div className="relative">
                    <input
                      id="checkout-cardholder"
                      name="cardholderName"
                      type="text"
                      required
                      value={form.cardholderName}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Card Number
                  </label>
                  <div className="relative">
                    <FiCreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="checkout-card-number"
                      name="cardNumber"
                      type="text"
                      required
                      value={form.cardNumber}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 transition-all font-mono tracking-widest"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                      Expiry Date
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="checkout-expiry"
                        name="expiryDate"
                        type="text"
                        required
                        value={form.expiryDate}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 transition-all font-mono"
                        placeholder="MM/YY"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                      CVC / CVV
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="checkout-cvc"
                        name="cvc"
                        type="text"
                        required
                        value={form.cvc}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 transition-all font-mono"
                        placeholder="•••"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10 mt-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">{plan.name} Plan</span>
                    <span className="text-white font-semibold">{plan.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm mt-2 pt-2 border-t border-white/10">
                    <span className="text-slate-300 font-semibold">Total Today</span>
                    <span className="text-[#00c2cb] font-bold text-lg">{plan.price}</span>
                  </div>
                </div>

                <button
                  id="checkout-submit"
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-[#00c2cb] to-[#0097a7] hover:from-[#00a4ac] hover:to-[#007b88] text-[#0B1E30] font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg shadow-[#00c2cb]/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <><span className="w-4 h-4 border-2 border-[#0B1E30]/40 border-t-[#0B1E30] rounded-full animate-spin" /> Processing…</>
                  ) : (
                    <><FiLock className="w-4 h-4" /> Pay {plan.price}</>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Checkout() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-slate-500">Loading…</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
