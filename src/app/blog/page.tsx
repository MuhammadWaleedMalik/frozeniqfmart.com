import Link from 'next/link';

export default function Blog() {
  const posts = [
    {
      title: "Global Supply Chain Trends in the Frozen Seafood Market",
      excerpt: "Discover the latest insights into how global supply chains are adapting to new demands in the frozen seafood sector.",
      date: "May 15, 2026",
      category: "Market Insights"
    },
    {
      title: "5 Tips for Negotiating Better B2B Prices",
      excerpt: "A comprehensive guide for buyers on how to approach suppliers and secure the best possible rates for bulk orders.",
      date: "May 10, 2026",
      category: "Trading Guide"
    },
    {
      title: "Understanding Cold Chain Logistics",
      excerpt: "Why maintaining strict temperature controls is the most critical aspect of the frozen food industry.",
      date: "May 02, 2026",
      category: "Logistics"
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0B1E30] mb-4">Industry Insights & News</h1>
          <p className="text-slate-600">
            Stay updated with the latest trends, guides, and news from the global frozen food market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-48 bg-slate-200 w-full flex items-center justify-center text-slate-400">
                [Image Placeholder]
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#00c2cb] uppercase tracking-wider">{post.category}</span>
                  <span className="text-xs text-slate-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0B1E30] mb-3 leading-snug">{post.title}</h3>
                <p className="text-slate-600 text-sm flex-1 mb-4">{post.excerpt}</p>
                <Link href="#" className="text-[#0B1E30] font-semibold hover:text-[#00c2cb] transition-colors text-sm">
                  Read Article &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
