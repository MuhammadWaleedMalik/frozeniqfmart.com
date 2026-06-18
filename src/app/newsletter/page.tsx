export default function Newsletter() {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-200 text-center">
          <div className="w-16 h-16 bg-[#00c2cb] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#0B1E30]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-[#0B1E30] mb-4">Subscribe to our Newsletter</h1>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto">
            Get the latest B2B frozen food market trends, pricing insights, and supplier spotlights delivered directly to your inbox.
          </p>

          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your work email address" 
              className="flex-1 px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]"
              required
            />
            <button 
              type="submit" 
              className="bg-[#0B1E30] hover:bg-[#00c2cb] hover:text-[#0B1E30] text-white font-bold py-3 px-6 rounded-md transition-colors"
            >
              Subscribe
            </button>
          </form>
          
          <p className="text-xs text-slate-500 mt-6">
            By subscribing, you agree to our <a href="/privacy-policy" className="underline hover:text-[#0B1E30]">Privacy Policy</a>. 
            You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </div>
  );
}
