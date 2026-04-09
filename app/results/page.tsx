import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { getCaseStudies } from "@/lib/supabase";
import { ArrowRight, TrendingUp, Clock, DollarSign, Quote } from "lucide-react";

const FALLBACK = [
  { id:"1", client_name: "Savannah Tech", industry: "Technology", challenge: "Stuck at TZS 10M/month with no systems", solution: "Restructured sales process, hired first sales lead, built CRM workflow", result_revenue: "+TZS 120M", result_growth: "+180%", result_time: "8 months", quote: "From 3 to 28 employees and profitable in under a year. Amani's coaching changed everything.", is_featured: true },
  { id:"2", client_name: "Coastal Retail Group", industry: "Retail", challenge: "Owner dependent — couldn't take a day off", solution: "Built management layer, standardised operations, created KPI dashboard", result_revenue: "+TZS 85M", result_growth: "+95%", result_time: "6 months", quote: "For the first time I took a full holiday and the business grew while I was away.", is_featured: false },
  { id:"3", client_name: "BuildRight Africa", industry: "Construction", challenge: "Winning contracts but losing money on delivery", solution: "Overhauled project costing, renegotiated supplier terms, built project management system", result_revenue: "+TZS 200M", result_growth: "+220%", result_time: "12 months", quote: "We went from losing money on big contracts to a 22% net margin. The strategic restructuring was a game changer.", is_featured: true },
  { id:"4", client_name: "Mwanga Foods", industry: "Food & Beverage", challenge: "Great product, zero distribution strategy", solution: "Designed retail distribution model, partnered with 3 distributors, launched WhatsApp ordering", result_revenue: "+TZS 45M", result_growth: "+140%", result_time: "4 months", quote: "We're in 60 shops now. Before coaching we were selling from home.", is_featured: false },
];

export default async function ResultsPage() {
  let caseStudies = FALLBACK;
  try {
    const { data } = await getCaseStudies();
    if (data && data.length > 0) caseStudies = data as typeof FALLBACK;
  } catch {}

  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">Proof of Work</p>
            <h1 className="font-display text-6xl font-semibold text-white mb-6 leading-tight">
              Real Businesses,<br /><span className="text-gold italic">Real Results</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              These aren't testimonials. These are documented transformations with before and after numbers.
            </p>
          </div>
        </section>

        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {caseStudies.map((cs) => (
                <div key={cs.id} className="bg-white rounded-2xl border border-navy/8 shadow-sm overflow-hidden">
                  <div className="bg-navy p-6 flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">{cs.client_name}</h3>
                      {cs.industry && <p className="text-white/40 text-xs font-mono uppercase tracking-wide mt-1">{cs.industry}</p>}
                    </div>
                    {cs.is_featured && <span className="bg-gold text-navy text-xs font-mono font-medium px-3 py-1 rounded-full">Featured</span>}
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {[[DollarSign, cs.result_revenue, "Revenue Added"], [TrendingUp, cs.result_growth, "Growth"], [Clock, cs.result_time, "Timeline"]].map(([Icon, val, label], i) => (
                        <div key={i} className="bg-cream rounded-xl p-3 text-center">
                          <Icon size={14} className="text-gold mx-auto mb-1" />
                          <p className="font-mono text-sm font-semibold text-navy">{val as string}</p>
                          <p className="text-slate text-xs">{label as string}</p>
                        </div>
                      ))}
                    </div>

                    {cs.challenge && (
                      <div className="mb-4">
                        <p className="text-xs font-mono text-navy/40 uppercase tracking-widest mb-1">The Challenge</p>
                        <p className="text-sm text-slate leading-relaxed">{cs.challenge}</p>
                      </div>
                    )}
                    {cs.solution && (
                      <div className="mb-4">
                        <p className="text-xs font-mono text-navy/40 uppercase tracking-widest mb-1">The Solution</p>
                        <p className="text-sm text-slate leading-relaxed">{cs.solution}</p>
                      </div>
                    )}
                    {cs.quote && (
                      <div className="border-l-2 border-gold/40 pl-4 mt-4">
                        <Quote size={16} className="text-gold/40 mb-1" />
                        <p className="text-sm italic text-slate">"{cs.quote}"</p>
                        <p className="text-xs font-mono text-navy/40 mt-1">— {cs.client_name}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-navy text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-display text-4xl font-semibold text-white mb-4">Ready to Write Your Story?</h2>
            <p className="text-white/60 mb-8">Book a free strategy call and let's explore what's possible for your business.</p>
            <Link href="/book" className="inline-flex items-center gap-2 bg-gold text-navy font-bold px-10 py-4 rounded-full hover:bg-gold-light transition-all">
              Start Your Transformation <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
