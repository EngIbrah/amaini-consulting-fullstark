import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getPublishedPosts } from "@/lib/supabase"; // Import your fetching logic

const FALLBACK_POSTS = [
  { slug: "pricing-your-services", title: "How to Price Your Services for Maximum Profit", excerpt: "Most Tanzanian entrepreneurs undercharge. Here's a framework to price with confidence.", category: "Business Strategy", read_time: 6 },
  { slug: "hiring-first-employee", title: "The First Hire: What Most Business Owners Get Wrong", excerpt: "Hiring too early or too late both kill businesses. This guide shows exactly when and who.", category: "Leadership", read_time: 8 },
  { slug: "marketing-dar-es-salaam", title: "Marketing Your Business in Dar es Salaam in 2025", excerpt: "WhatsApp, Instagram, word of mouth — what actually works for Tanzanian businesses right now.", category: "Marketing", read_time: 5 },
];

export default async function BlogPreview() {
  // 1. Fetch live data from Supabase
  const { data: livePosts, error } = await getPublishedPosts();

  // 2. Decide what to display: Live data (top 3) or Fallbacks
  const displayPosts = (livePosts && livePosts.length > 0) 
    ? livePosts.slice(0, 3) 
    : FALLBACK_POSTS;

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-3">Insights</p>
            <h2 className="font-display text-5xl font-semibold text-navy">From the<br /><span className="text-gold italic">Growth Desk</span></h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all text-sm">
            All Articles <ArrowRight size={14} />
          </Link>
        </div>

        {/* Dynamic Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {displayPosts.map((post, i) => (
            <Link 
              key={post.slug || i} 
              href={`/blog/${post.slug}`} 
              className="bg-white rounded-2xl overflow-hidden group hover:shadow-lg transition-shadow border border-navy/5 flex flex-col h-full"
            >
              {/* Card Image Area */}
              <div className="h-44 bg-gradient-to-br from-navy to-navy-dark relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #C9973A 1px, transparent 0)", backgroundSize: "24px 24px" }} />
                
                {/* Use cover_image if it exists in DB, otherwise use pattern */}
                {post.cover_image && (
                  <img src={post.cover_image} alt={post.title} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500" />
                )}
                
                <div className="absolute bottom-4 left-4">
                  <span className="bg-gold text-navy text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {post.category || "Insight"}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold text-navy mb-3 group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-slate text-sm leading-relaxed mb-6 line-clamp-2">
                  {post.excerpt}
                </p>
                
                <div className="mt-auto flex items-center gap-3 text-[10px] font-mono font-bold text-slate/40 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Clock size={12} className="text-gold" /> {post.read_time || "5"} min read</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}