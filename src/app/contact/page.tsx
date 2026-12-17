export default function Contact() {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0B1E30] mb-4">Contact Us</h1>
          <p className="text-slate-600">
            Have questions about FrozenIQFMart? Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-[#0B1E30] mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-bold text-[#0B1E30]">Headquarters</h4>
                <p className="text-slate-600">123 Global Trade Blvd, Suite 400<br/>Business District, NY 10001<br/>United States</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0B1E30]">General Inquiries</h4>
                <p className="text-slate-600">contact@frozeniqfmart.invalid</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0B1E30]">Support</h4>
                <p className="text-slate-600">contact@frozeniqfmart.invalid<br/>12345678</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Your Name</label>
                <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Email Address</label>
                <input type="email" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Subject</label>
                <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Message</label>
                <textarea rows={4} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" required></textarea>
              </div>
              <button type="submit" className="w-full bg-[#0B1E30] text-white hover:bg-[#00c2cb] hover:text-[#0B1E30] font-bold py-3 px-4 rounded-md transition-colors mt-2">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
