import Link from 'next/link';

export default function BecomeSupplier() {
  return (
    <div className="flex-1 flex flex-col">
      <section className="bg-[#0B1E30] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Grow Your Business Globally</h1>
        <p className="text-lg md:text-xl text-[#a0aec0] max-w-2xl mx-auto">
          Join FrozenIgfMart's network of verified suppliers and connect with serious buyers across 150+ countries.
        </p>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#0B1E30] mb-6">Why Sell on FrozenIgfMart?</h2>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-[#0B1E30]">Global Reach</h4>
                <p className="text-slate-600 mt-2">Access thousands of active buyers looking for high-quality frozen products daily. Expand your market beyond borders.</p>
              </div>
              
              <div>
                <h4 className="text-xl font-bold text-[#0B1E30]">Trust & Verification</h4>
                <p className="text-slate-600 mt-2">Stand out as a verified supplier. Our strict verification process ensures a high-trust environment, giving buyers confidence to trade with you.</p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-[#0B1E30]">Direct Communication</h4>
                <p className="text-slate-600 mt-2">Receive RFQs directly and negotiate terms without middlemen. Keep your margins and build long-lasting relationships.</p>
              </div>
            </div>

            <div className="mt-8">
              <Link href="/contact" className="inline-block bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-semibold py-3 px-8 rounded-md transition-colors text-lg">
                Apply to Become a Supplier
              </Link>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="bg-[#081a2b] p-6 text-center border-b border-slate-700">
              <h3 className="text-white text-xl font-bold">Supplier Application Form</h3>
            </div>
            <div className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Company Name</label>
                  <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Business Email</label>
                  <input type="email" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Product Category</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required>
                    <option value="">Select Primary Category</option>
                    <option value="seafood">Frozen Seafood</option>
                    <option value="meat">Frozen Meat</option>
                    <option value="poultry">Frozen Poultry</option>
                    <option value="veg">Frozen Vegetables & Fruits</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-[#0B1E30] text-white hover:bg-[#00c2cb] hover:text-[#0B1E30] font-bold py-2 px-4 rounded-md transition-colors mt-2">
                  Start Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
