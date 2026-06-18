import Link from 'next/link';

export default function TradeDesk() {
  return (
    <div className="flex-1 flex flex-col">
      <section className="bg-[#0B1E30] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Trade Desk Services</h1>
        <p className="text-lg md:text-xl text-[#a0aec0] max-w-2xl mx-auto">
          Dedicated support for high-volume transactions, logistics coordination, and market intelligence.
        </p>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="space-y-12">
          <div className="bg-white p-8 rounded-xl shadow-md border border-slate-100">
            <h2 className="text-2xl font-bold text-[#0B1E30] mb-4">What is the Trade Desk?</h2>
            <p className="text-slate-600 leading-relaxed">
              The FrozenIgfMart Trade Desk is an exclusive service designed for enterprise buyers and high-volume suppliers. 
              Our experienced brokers act as intermediaries to facilitate complex negotiations, secure payment terms, and 
              ensure smooth end-to-end logistics for international frozen food shipments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B1E30] mb-3">Escrow & Secure Payments</h3>
              <p className="text-slate-600">
                Protect your capital with our trusted financial partners. We facilitate letters of credit and secure escrow 
                arrangements for peace of mind.
              </p>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B1E30] mb-3">Logistics Support</h3>
              <p className="text-slate-600">
                Cold chain logistics is complex. Let our Trade Desk handle freight forwarding, customs clearance, and 
                temperature-controlled transport arrangements.
              </p>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B1E30] mb-3">Quality Assurance</h3>
              <p className="text-slate-600">
                We coordinate with globally recognized 3rd-party inspection agencies (e.g., SGS, Bureau Veritas) to verify 
                product quality before shipment.
              </p>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B1E30] mb-3">Market Intelligence</h3>
              <p className="text-slate-600">
                Get access to real-time pricing trends, supply forecasts, and customized sourcing reports tailored to your 
                procurement needs.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-slate-700 mb-6">Need assistance with a large order?</p>
            <Link href="/contact" className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-semibold py-3 px-8 rounded-md transition-colors text-lg inline-block">
              Contact the Trade Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
