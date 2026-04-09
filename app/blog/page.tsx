import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/supabase"; 
import { Clock, ArrowRight } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  // Fetch real data from Supabase
  const { data: posts, error } = await getPublishedPosts();

  if (error) {
    console.error("Error loading posts:", error);
  }

  return (
    <>
      <Navbar />
      <main className="bg-[#020617]">
        {/* Hero Section */}
        <section className="relative pt-40 pb-24 border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,151,58,0.05),transparent_70%)]" />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <p className="font-mono text-[10px] text-gold uppercase tracking-[0.4em] font-black mb-4">The Growth Desk</p>
            <h1 className="font-display text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Strategic <br />
              <span className="text-gold italic font-medium font-serif">Perspectives</span>
            </h1>
            <p className="text-white/40 text-lg max-w-xl mx-auto font-light leading-relaxed">
              Executive-level insights written specifically for the Tanzanian business landscape.
            </p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-24 bg-[#FDFCF9]">
          <div className="max-w-7xl mx-auto px-6">
            {!posts || posts.length === 0 ? (
               <div className="text-center py-20 text-navy/20 font-mono uppercase tracking-widest">
                 No insights published yet.
               </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <Link 
                    key={post.id} 
                    href={`/blog/${post.slug}`} 
                    className="bg-white rounded-sm overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 border border-navy/5 flex flex-col"
                  >
                    <div className="h-48 bg-[#0a1420] relative overflow-hidden">
                      {post.cover_image ? (
                        <img 
                          src={post.cover_image} 
                          alt={post.title} 
                          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="absolute inset-0 opacity-[0.03]" 
                             style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #C9973A 1px, transparent 0)", backgroundSize: "32px 32px" }} />
                      )}
                      <div className="absolute bottom-4 left-4">
                        <span className="bg-gold text-navy text-[10px] font-mono font-black uppercase tracking-widest px-3 py-1.5 rounded-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-8 flex-1 flex flex-col">
                      <h2 className="font-display text-2xl font-bold text-navy mb-4 group-hover:text-gold transition-colors leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-navy/50 text-sm leading-relaxed mb-8 flex-1">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-navy/5">
                        <span className="flex items-center gap-2 text-[10px] font-mono font-bold text-navy/30 uppercase tracking-widest">
                          <Clock size={12} className="text-gold/50" /> 
                          {post.read_time} min read
                        </span>
                        <span className="text-navy text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 group-hover:text-gold transition-all">
                          Full Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}