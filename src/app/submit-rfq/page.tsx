"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SubmitRFQ() {
  const router = useRouter();

  useEffect(() => {
    // Basic mock authentication check
    if (!document.cookie.includes('auth=true')) {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-[#0B1E30] mb-4">Submit a Request for Quotation</h1>
          <p className="text-slate-600">
            Let verified suppliers compete for your business. Fill out the details below to receive competitive quotes.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-2">Product Name *</label>
                <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="e.g. Frozen Atlantic Salmon" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-2">Category *</label>
                <select className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required>
                  <option value="">Select Category</option>
                  <option value="seafood">Seafood</option>
                  <option value="meat">Meat & Poultry</option>
                  <option value="vegetables">Vegetables</option>
                  <option value="fruits">Fruits</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-2">Quantity Required *</label>
                <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="e.g. 20 MT" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-2">Target Price (Optional)</label>
                <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="e.g. USD 5,000 / MT" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0B1E30] mb-2">Detailed Specifications *</label>
              <textarea rows={5} className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="Provide detailed requirements, packaging, certificates needed, etc." required></textarea>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full bg-[#0B1E30] hover:bg-[#00c2cb] hover:text-[#0B1E30] text-white font-bold py-3 px-4 rounded-md transition-colors shadow-sm text-lg">
                Submit RFQ Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
