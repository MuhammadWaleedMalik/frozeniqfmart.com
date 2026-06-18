export default function DataProtection() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl min-h-screen">
      <h1 className="text-4xl font-bold text-[#0B1E30] mb-8">Data Protection</h1>
      
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p>Last Updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">Our Commitment to Security</h2>
          <p>
            At FrozenIgfMart, data protection is fundamentally important to us. We have implemented technical and 
            organizational measures designed to secure your personal information from accidental loss and from unauthorized 
            access, use, alteration, and disclosure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">GDPR and Global Compliance</h2>
          <p>
            For users in the European Economic Area (EEA) and the UK, we adhere strictly to the General Data Protection 
            Regulation (GDPR). We ensure that your data is processed lawfully, fairly, and in a transparent manner.
          </p>
          <p className="mt-2">Your rights include:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>The right to access, update or to delete the information we have on you.</li>
            <li>The right of rectification.</li>
            <li>The right to object to our processing of your Personal Data.</li>
            <li>The right of restriction.</li>
            <li>The right to data portability.</li>
            <li>The right to withdraw consent.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">Data Retention</h2>
          <p>
            We will only retain your personal data for as long as reasonably necessary to fulfill the purposes we collected 
            it for, including for the purposes of satisfying any legal, regulatory, tax, accounting or reporting requirements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">Contacting the DPO</h2>
          <p>
            If you wish to exercise any of these rights, please contact our Data Protection Officer at dpo@frozenigfmart.com.
          </p>
        </section>
      </div>
    </div>
  );
}
