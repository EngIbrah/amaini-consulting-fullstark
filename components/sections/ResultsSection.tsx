"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp, BarChart3, Clock } from "lucide-react";
import { getCaseStudies } from "@/lib/supabase";

interface CaseStudy {
  client_name: string;
  industry?: string;
  result_revenue?: string;
  result_growth?: string;
  result_time?: string;
  quote?: string;
  is_featured?: boolean;
}

export function ResultsSection() {
  const [items, setItems] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await getCaseStudies();
      if (!error && data) {
        setItems(data.slice(0, 3));
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <section className="relative py-12 sm:py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <div className="inline-block px-4 py-1.5 border border-gold/30 bg-gold/5 rounded-full mb-4">
            <p className="font-mono text-[9px] sm:text-[10px] text-gold uppercase tracking-[0.3em] font-bold">
              Real Client Outcomes
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-navy leading-tight">
            Real Growth. <span className="text-gold italic">Real Businesses.</span>
          </h2>
          <p className="mt-4 text-navy/70 text-sm sm:text-base font-medium max-w-xl mx-auto">
            Results from Tanzanian business owners who moved from informal operations to structured, profitable businesses.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 mb-12 sm:mb-16">
          {loading ? (
            [1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-navy/5 animate-pulse rounded-2xl border border-navy/10" />
            ))
          ) : (
            items.map((cs, i) => (
              <div 
                key={i} 
                className="group relative bg-navy p-5 sm:p-8 rounded-2xl shadow-xl border border-white/5 hover:translate-y-[-5px] transition-all duration-500"
              >
                {/* Status Indicator */}
                <div className="absolute top-6 right-6 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-[9px] font-mono text-white/30 uppercase">
                     Verified Result
                   </span>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold mb-1">
                    {cs.industry || "Business"}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-gold transition-colors">
                    {cs.client_name}
                  </h3>
                </div>

                {/* Stat Blocks */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-white/40">
                        <TrendingUp size={14} />
                        <span className="text-[9px] font-mono uppercase tracking-tighter">
                          Revenue
                        </span>
                    </div>
                    <span className="text-sm sm:text-base font-bold text-white">
                      {cs.result_revenue ? `TZS ${cs.result_revenue}` : "TZS —"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-white/40">
                        <BarChart3 size={14} />
                        <span className="text-[9px] font-mono uppercase tracking-tighter">
                          Growth
                        </span>
                    </div>
                    <span className="text-sm sm:text-base font-bold text-gold">
                      {cs.result_growth || "—"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-white/40">
                        <Clock size={14} />
                        <span className="text-[9px] font-mono uppercase tracking-tighter">
                          Duration
                        </span>
                    </div>
                    <span className="text-sm sm:text-base font-bold text-white">
                      {cs.result_time || "—"}
                    </span>
                  </div>
                </div>

                <p className="text-white/60 text-xs sm:text-sm leading-relaxed italic border-l-2 border-gold/30 pl-4 py-1">
                  "{cs.quote || "Client achieved measurable business improvement through structured systems."}"
                </p>
              </div>
            ))
          )}
        </div>

        {/* Call to Action */}
        <div className="flex flex-col items-center">
          <Link 
            href="/results" 
            className="group flex items-center gap-4 px-8 py-4 bg-navy text-white hover:bg-gold hover:text-navy font-bold rounded-full transition-all duration-300 shadow-xl shadow-navy/20 border border-white/10"
          >
            <span className="text-[11px] uppercase tracking-[0.2em]">
              View Full Client Results
            </span>
            <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </Link>

          <p className="mt-6 text-navy/40 text-[9px] font-mono uppercase tracking-widest font-bold">
            Real client data from Tanzanian businesses
          </p>
        </div>
      </div>
    </section>
  );
}