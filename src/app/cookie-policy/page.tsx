export default function CookiePolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl min-h-screen">
      <h1 className="text-4xl font-bold text-[#0B1E30] mb-8">Cookie Policy</h1>
      
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p>Last Updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">What Are Cookies?</h2>
          <p>
            Cookies are small text files that are placed on your computer or mobile device when you browse websites. 
            Our platform uses cookies, as almost all websites do, to help provide you with the best experience we can.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">How We Use Cookies</h2>
          <p>We use cookies for the following purposes:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>Essential Cookies:</strong> These are strictly necessary to provide you with services available through our platform and to use some of its features, such as access to secure areas.</li>
            <li><strong>Performance and Functionality Cookies:</strong> These are used to enhance the performance and functionality of our platform but are non-essential to their use.</li>
            <li><strong>Analytics and Customization Cookies:</strong> These collect information that is used either in aggregate form to help us understand how our platform is being used or how effective our marketing campaigns are, or to help us customize our platform for you.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">Managing Cookies</h2>
          <p>
            You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls 
            to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access 
            to some functionality and areas of our website may be restricted.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#0B1E30] mb-4">Updates to this Policy</h2>
          <p>
            We may update this Cookie Policy from time to time in order to reflect changes to the cookies we use or for 
            other operational, legal or regulatory reasons.
          </p>
        </section>
      </div>
    </div>
  );
}
