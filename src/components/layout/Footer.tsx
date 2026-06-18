import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0B1E30] text-[#a0aec0] pt-16 pb-0 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight text-white">
                Frozen<span className="text-[#00c2cb]">IgfMart</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              The global frozen food industry's B2B trade platform. Connecting buyers and verified suppliers since 2000.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6">Platform</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/submit-rfq" className="hover:text-[#00c2cb] transition-colors">Submit RFQ</Link></li>
              <li><Link href="/become-supplier" className="hover:text-[#00c2cb] transition-colors">Become a Supplier</Link></li>
              <li><Link href="/how-it-works" className="hover:text-[#00c2cb] transition-colors">How It Works</Link></li>
              <li><Link href="/about-us" className="hover:text-[#00c2cb] transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/newsletter" className="hover:text-[#00c2cb] transition-colors">Newsletter</Link></li>
              <li><Link href="/blog" className="hover:text-[#00c2cb] transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-[#00c2cb] transition-colors">Contact</Link></li>
              <li><Link href="/trade-desk" className="hover:text-[#00c2cb] transition-colors">Trade Desk</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-[#00c2cb] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-[#00c2cb] transition-colors">Terms of Service</Link></li>
              <li><Link href="/data-protection" className="hover:text-[#00c2cb] transition-colors">Data Protection</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-[#00c2cb] transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1a334d] py-6 flex flex-col md:flex-row items-center justify-between text-xs">
          <p>© 2026 FrozenIgfMart. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Privacy & Data Ownership Guarantee</p>
          <button className="mt-2 md:mt-0 hover:text-white transition-colors">Cookie Settings</button>
        </div>
      </div>

      {/* Cookie Banner (Fixed at Bottom for demo, matching screenshot styling) */}
      <div className="bg-[#081a2b] border-t border-[#1a334d] text-white py-3">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="flex-1">
            FrozenIgfMart uses cookies to improve your experience and comply with privacy regulations. You can accept all cookies or decline non-essential ones.
          </p>
          <div className="flex items-center gap-2">
            <button className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-medium py-2 px-4 transition-colors">
              Accept All
            </button>
            <button className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-medium py-2 px-4 transition-colors">
              Decline
            </button>
            <Link href="/cookie-policy" className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-medium py-2 px-4 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
