import Link from 'next/link';

export default function AboutUs() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="bg-[#0B1E30] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About FrozenIgfMart</h1>
        <p className="text-lg md:text-xl text-[#a0aec0] max-w-2xl mx-auto">
          The global frozen food industry's B2B trade platform. Connecting buyers and verified suppliers since 2000.
        </p>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#0B1E30] mb-6">Our Story</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Since our inception in 2000, FrozenIgfMart has been at the forefront of the global B2B frozen food trade. 
              We recognized the complexities and challenges businesses face when sourcing high-quality frozen products across borders. 
              Our mission was simple: to create a secure, efficient, and transparent platform that bridges the gap between verified 
              suppliers and serious buyers worldwide.
            </p>
            <p className="text-slate-700 leading-relaxed mb-6">
              Today, FrozenIgfMart stands as the premier destination for the frozen food industry, facilitating thousands of 
              transactions and fostering long-term business relationships built on trust and reliability.
            </p>
            <div className="flex gap-4">
              <Link href="/contact" className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-semibold py-3 px-6 rounded-md transition-colors">
                Contact Us
              </Link>
              <Link href="/how-it-works" className="bg-white border-2 border-[#0B1E30] hover:bg-[#0B1E30] hover:text-white text-[#0B1E30] font-semibold py-3 px-6 rounded-md transition-colors">
                How It Works
              </Link>
            </div>
          </div>
          <div className="bg-slate-100 rounded-lg p-8 h-full flex flex-col justify-center shadow-inner">
            <div className="grid grid-cols-2 gap-8 text-center">
              <div>
                <h3 className="text-4xl font-extrabold text-[#00c2cb] mb-2">24+</h3>
                <p className="text-[#0B1E30] font-medium">Years Experience</p>
              </div>
              <div>
                <h3 className="text-4xl font-extrabold text-[#00c2cb] mb-2">10k+</h3>
                <p className="text-[#0B1E30] font-medium">Verified Suppliers</p>
              </div>
              <div>
                <h3 className="text-4xl font-extrabold text-[#00c2cb] mb-2">150+</h3>
                <p className="text-[#0B1E30] font-medium">Countries Served</p>
              </div>
              <div>
                <h3 className="text-4xl font-extrabold text-[#00c2cb] mb-2">99%</h3>
                <p className="text-[#0B1E30] font-medium">Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
