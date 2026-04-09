import { Star, Quote } from "lucide-react";
import { getActiveTestimonials } from "@/lib/supabase"; 

export default async function TestimonialsSection() {
  let testimonials = [];
  
  try {
    const { data } = await getActiveTestimonials();
    testimonials = data || [];
  } catch (error) {
    console.error("Error loading testimonials:", error);
  }

  if (testimonials.length === 0) return null;

  return (
    <section className="py-12 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14">
          <p className="font-mono text-[10px] sm:text-xs text-gold uppercase tracking-widest mb-3">
            Client Stories
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-navy mb-4 leading-tight">
            Results That Speak<br /><span className="text-gold italic">For Themselves</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.slice(0, 3).map((t) => (
            <div 
              key={t.id} 
              // Dark UI Card (bg-navy) with smaller padding on mobile
              className="bg-navy rounded-2xl p-5 sm:p-8 shadow-xl border border-white/5 flex flex-col hover:translate-y-[-4px] transition-all duration-300"
            >
              <Quote size={24} className="text-gold/20 mb-4" />
              
              {/* Using t.quote to match your schema */}
              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 italic flex-1">
                "{t.quote}"
              </p>
              
              <div className="flex items-center justify-between pt-5 border-t border-white/10">
                <div className="min-w-0">
                  <p className="font-semibold text-white text-xs sm:text-sm truncate">
                    {t.client_name}
                  </p>
                  {/* Using t.business to match your schema */}
                  {t.business && (
                    <p className="text-gold/60 font-mono text-[9px] sm:text-[10px] mt-0.5 truncate uppercase tracking-wider">
                      {t.business}
                    </p>
                  )}
                </div>
                
                <div className="flex gap-0.5 flex-shrink-0 ml-2">
                  {Array.from({ length: t.rating || 5 }).map((_, s) => (
                    <Star key={s} size={10} fill="#C9973A" className="text-gold border-none" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}