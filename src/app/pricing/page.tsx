"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useAuth } from '@/components/layout/AuthContext';
import { useToast } from '@/components/layout/Toast';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$30',
    period: '/ month',
    description: 'Perfect for small businesses getting started.',
    features: ['Up to 10 RFQs per month', 'Standard Supplier Verification', 'Email Support'],
    highlighted: false,
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '$50',
    period: '/ month',
    description: 'Ideal for growing companies.',
    features: ['Up to 50 RFQs per month', 'Priority Supplier Matching', '24/7 Chat Support', 'Basic Market Insights'],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$100',
    period: '/ month',
    description: 'For enterprise operations.',
    features: ['Unlimited RFQs', 'Dedicated Trade Broker', 'Trade Desk Logistics Support', 'Advanced Analytics'],
    highlighted: false,
  },
];

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-[#00c2cb] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PricingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();

  const handleSelectPlan = (planId: string) => {
    if (isAdmin) {
      showToast('Admin accounts cannot subscribe to plans.', 'warning');
      return;
    }
    if (!user) {
      showToast('Please log in to select a plan.', 'warning');
      router.push('/login');
      return;
    }
    router.push(`/checkout?plan=${planId}`);
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-50 to-white min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="inline-block bg-[#00c2cb]/10 text-[#00a4ac] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#00c2cb]/20">
            Transparent Pricing
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B1E30] mb-4">
            Simple Plans, Powerful Results
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl flex flex-col transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-[#0B1E30] text-white shadow-2xl shadow-[#0B1E30]/30 scale-105 p-8 border border-[#00c2cb]/30'
                  : 'bg-white text-[#0B1E30] shadow-md border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              {plan.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#00c2cb] to-[#0097a7] text-[#0B1E30] text-xs font-bold px-5 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                  {plan.badge}
                </div>
              )}

              <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-[#0B1E30]'}`}>
                {plan.name}
              </h3>
              <p className={`mb-6 text-sm ${plan.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                {plan.description}
              </p>

              <div className="mb-8">
                <span className={`text-5xl font-extrabold ${plan.highlighted ? 'text-white' : 'text-[#0B1E30]'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ml-1 ${plan.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className={`text-sm ${plan.highlighted ? 'text-slate-300' : 'text-slate-700'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                id={`plan-select-${plan.id}`}
                onClick={() => handleSelectPlan(plan.id)}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all duration-200 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-[#00c2cb] to-[#0097a7] text-[#0B1E30] hover:from-[#00a4ac] hover:to-[#007b88] shadow-lg shadow-[#00c2cb]/30'
                    : 'bg-[#0B1E30] text-white hover:bg-[#00c2cb] hover:text-[#0B1E30]'
                }`}
              >
                {plan.id === 'premium' ? 'Get Enterprise' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>

        {/* Trust section */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm">
            ✓ No hidden fees &nbsp;·&nbsp; ✓ Cancel anytime &nbsp;·&nbsp; ✓ 30-day money-back guarantee
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-slate-500">Loading…</div>}>
      <PricingContent />
    </Suspense>
  );
}
