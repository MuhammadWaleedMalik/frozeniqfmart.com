import { FaSearch, FaHandshake, FaBoxOpen } from 'react-icons/fa';

export default function HowItWorks() {
  return (
    <div className="flex-1 flex flex-col">
      <section className="bg-[#0B1E30] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h1>
        <p className="text-lg md:text-xl text-[#a0aec0] max-w-2xl mx-auto">
          Simplifying the global frozen food trade. Discover how easy it is to buy or sell on FrozenIgfMart.
        </p>
      </section>

      <section className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          
          {/* Step 1 */}
          <div className="text-center relative z-10 bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="w-20 h-20 bg-[#0B1E30] text-[#00c2cb] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl shadow-md">
              <FaSearch />
            </div>
            <h3 className="text-2xl font-bold text-[#0B1E30] mb-4">1. Search & Connect</h3>
            <p className="text-slate-600 leading-relaxed">
              Buyers can easily browse our extensive catalog of verified suppliers or submit a Request for Quotation (RFQ) 
              to let suppliers come to them with the best offers.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center relative z-10 bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="w-20 h-20 bg-[#0B1E30] text-[#00c2cb] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl shadow-md">
              <FaHandshake />
            </div>
            <h3 className="text-2xl font-bold text-[#0B1E30] mb-4">2. Negotiate</h3>
            <p className="text-slate-600 leading-relaxed">
              Communicate directly with verified suppliers securely through our platform. Discuss specifications, pricing, 
              and logistics to ensure you get exactly what you need.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center relative z-10 bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="w-20 h-20 bg-[#0B1E30] text-[#00c2cb] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl shadow-md">
              <FaBoxOpen />
            </div>
            <h3 className="text-2xl font-bold text-[#0B1E30] mb-4">3. Trade Securely</h3>
            <p className="text-slate-600 leading-relaxed">
              Finalize your agreement and proceed with the transaction. With our verified supplier network and Trade Desk 
              services, your global sourcing is safer than ever.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
