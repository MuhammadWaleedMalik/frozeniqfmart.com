export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl min-h-screen">
      <h1 className="text-4xl font-bold text-[#0B1E30] mb-8">Privacy Policy</h1>
      
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p>Last Updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">1. Introduction</h2>
          <p>
            Welcome to FrozenIgfMart. We are committed to protecting your personal information and your right to privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our 
            B2B trade platform.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">2. Information We Collect</h2>
          <p>
            We collect personal information that you voluntarily provide to us when you register on the platform, 
            express an interest in obtaining information about us or our products and services (such as submitting an RFQ), 
            or otherwise contact us.
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>Business Information:</strong> Company name, registration numbers, and trading history.</li>
            <li><strong>Contact Information:</strong> Name, email address, phone number, and physical address.</li>
            <li><strong>Transaction Data:</strong> Details about RFQs, bids, and communications between buyers and suppliers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">3. How We Use Your Information</h2>
          <p>We use personal information collected via our platform for a variety of business purposes described below:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>To facilitate account creation and logon process.</li>
            <li>To manage user accounts and provide customer support.</li>
            <li>To fulfill and manage requests for quotations (RFQs) and supplier verification.</li>
            <li>To send administrative information to you regarding our business.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">4. Sharing Your Information</h2>
          <p>
            As a B2B platform, certain information is shared to facilitate trade. Your business profile and RFQ details 
            will be shared with verified suppliers or buyers as necessary to complete transactions. We do not sell your 
            data to third-party advertisers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">5. Contact Us</h2>
          <p>
            If you have questions or comments about this notice, you may email us at contact@frozeniqfmart.invalid.
          </p>
        </section>
      </div>
    </div>
  );
}
