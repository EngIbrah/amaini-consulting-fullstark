import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { getPublishedProducts } from "@/lib/supabase";
import { ShoppingBag, BookOpen, Video, FileText, Package, MessageCircle, ArrowRight, Star } from "lucide-react";

const TYPE_ICONS: Record<string, any> = {
  book: BookOpen,
  course: Video,
  template: FileText,
  bundle: Package,
  digital: FileText,
  coaching: Star,
};

const TYPE_COLORS: Record<string, string> = {
  book: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  course: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  template: "bg-green-500/10 text-green-400 border-green-500/20",
  bundle: "bg-gold/10 text-gold border-gold/20",
  digital: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  coaching: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default async function StorePage() {
  let products = [];
  try {
    const { data } = await getPublishedProducts();
    products = data || [];
  } catch (error) {
    console.error(error);
  }

  const featured = products.filter((p) => p.is_featured);
  const all = products;

  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 border border-gold/30 text-gold text-[10px] sm:text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <ShoppingBag size={12} />
              Knowledge Store
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white mb-5 leading-tight">
              Learn. Apply.<br /><span className="text-gold italic">Grow.</span>
            </h1>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Books, courses, and templates distilled from years of expertise. Practical resources you can start using today.
            </p>
          </div>
        </section>

        {/* Featured Section */}
        {featured.length > 0 && (
          <section className="py-12 sm:py-16 bg-cream">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy mb-6 sm:mb-8">
                Featured<span className="text-gold italic"> Products</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {featured.map((p) => {
                  const Icon = TYPE_ICONS[p.type] || FileText;
                  const badgeClass = TYPE_COLORS[p.type] || TYPE_COLORS.digital;
                  return (
                    <Link key={p.id} href={`/store/${p.slug}`} className="bg-white rounded-2xl border border-navy/8 shadow-sm overflow-hidden group hover:shadow-xl hover:shadow-navy/10 transition-all flex flex-col">
                      <div className="aspect-[4/3] relative overflow-hidden bg-navy">
                        {p.cover_image ? (
                          <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Icon size={48} className="text-gold/20" />
                          </div>
                        )}
                        <div className="absolute top-3 right-3 z-10">
                          <span className="bg-gold text-navy text-[10px] font-mono font-bold px-2 py-1 rounded-md shadow-lg">FEATURED</span>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-60" />
                      </div>
                      
                      <div className="p-5 sm:p-6 flex-1 flex flex-col">
                        <span className={`inline-flex items-center text-[10px] font-mono px-2 py-0.5 rounded border ${badgeClass} mb-3 w-fit`}>
                          {p.type?.toUpperCase()}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy group-hover:text-gold transition-colors leading-tight mb-3">
                          {p.title}
                        </h3>
                        <p className="text-slate text-sm line-clamp-2 mb-4 flex-1">{p.description}</p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-navy/5">
                          <p className="font-mono text-xl font-bold text-navy">{p.currency} {p.price.toLocaleString()}</p>
                          <div className="bg-navy text-white p-2 rounded-full group-hover:bg-gold group-hover:text-navy transition-colors">
                            <ArrowRight size={16} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* All Products Grid */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy mb-6 sm:mb-8">
              All<span className="text-gold italic"> Products</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {all.map((p) => {
                const badgeClass = TYPE_COLORS[p.type] || TYPE_COLORS.digital;
                return (
                  <Link key={p.id} href={`/store/${p.slug}`} className="bg-cream rounded-xl border border-navy/5 p-4 group hover:shadow-md transition-all flex flex-col gap-3">
                    {p.cover_image && (
                      <div className="aspect-video w-full rounded-lg overflow-hidden mb-1">
                        <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1">
                      <span className={`inline-flex text-[10px] font-mono px-2 py-0.5 rounded border ${badgeClass} mb-2`}>
                        {p.type?.toUpperCase()}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-navy group-hover:text-gold transition-colors leading-tight mb-2">
                        {p.title}
                      </h3>
                      <p className="text-slate text-xs line-clamp-2 leading-relaxed">{p.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-navy/5">
                      <p className="font-mono font-bold text-navy text-sm">{p.currency} {p.price.toLocaleString()}</p>
                      <span className="text-gold text-xs font-semibold flex items-center gap-1">
                        Details <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* WhatsApp CTA */}
        <section className="py-12 sm:py-16 bg-navy text-center px-6">
          <div className="max-w-2xl mx-auto">
            <MessageCircle size={32} className="text-green-400 mx-auto mb-4" />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">Need Guidance?</h2>
            <p className="text-white/60 mb-8 text-sm sm:text-base">Not sure which resource is right for your current business stage? Chat with us directly.</p>
            <a
              href="https://wa.me/255712345678"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full transition-all text-sm"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}