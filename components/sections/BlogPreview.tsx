import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getPublishedPosts } from "@/lib/supabase";

const FALLBACK_POSTS = [
  { slug: "pricing-your-services", title: "How to Price Your Services for Better Profit in Tanzania", excerpt: "Many small business owners in Tanzania undercharge. This guide shows a simple way to price your services confidently and sustainably.", category: "Business Strategy", read_time: 6 },
  { slug: "hiring-first-employee", title: "Hiring Your First Employee: What Tanzanian Business Owners Should Know", excerpt: "Hiring too early or too late can hurt your business. Learn when and how to hire your first staff member properly.", category: "Leadership", read_time: 8 },
  { slug: "marketing-dar-es-salaam", title: "Marketing Your Business in Dar es Salaam (What Actually Works in 2025)", excerpt: "From WhatsApp to Instagram to referrals—this breakdown shows what actually drives customers for SMEs in Tanzania today.", category: "Marketing", read_time: 5 },
];

export default async function BlogPreview() {
  const { data: livePosts } = await getPublishedPosts();

  const displayPosts =
    livePosts && livePosts.length > 0
      ? livePosts.slice(0, 3)
      : FALLBACK_POSTS;

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-3">
              Business Insights
            </p>
            <h2 className="font-display text-5xl font-semibold text-navy">
              Practical <br />
              <span className="text-gold italic">Business Lessons</span>
            </h2>
          </div>

          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all text-sm"
          >
            Read More Articles <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {displayPosts.map((post, i) => (
            <Link 
              key={post.slug || i}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-2xl overflow-hidden group hover:shadow-lg transition-shadow border border-navy/5 flex flex-col h-full"
            >

              {/* Image Area */}
              <div className="h-44 bg-gradient-to-br from-navy to-navy-dark relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 2px 2px, #C9973A 1px, transparent 0)",
                    backgroundSize: "24px 24px",
                  }}
                />

                {post.cover_image && (
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                <div className="absolute bottom-4 left-4">
                  <span className="bg-gold text-navy text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {post.category || "Business Insight"}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold text-navy mb-3 group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>

                <p className="text-slate text-sm leading-relaxed mb-6 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center gap-3 text-[10px] font-mono font-bold text-slate/40 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} className="text-gold" />
                    {post.read_time || 5} min read
                  </span>
                </div>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}