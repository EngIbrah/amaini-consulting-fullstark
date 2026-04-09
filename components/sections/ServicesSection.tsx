"use client";
import Link from "next/link";
import { Users, TrendingUp, Globe, ArrowRight, ShieldCheck } from "lucide-react";

const topServices = [
  { 
    icon: Users, 
    title: "1-on-1 Elite Coaching", 
    desc: "Personalized mentorship designed for established leaders looking to scale their legacy and influence.",
    tag: "High Proximity" 
  },
  { 
    icon: TrendingUp, 
    title: "Market Expansion", 
    desc: "Strategic frameworks to identify and capture growth levers within the East African economic landscape.",
    tag: "Scale"
  },
  { 
    icon: Globe, 
    title: "Executive Mastermind", 
    desc: "An exclusive monthly cohort of top entrepreneurs sharing high-level strategy and market breakthroughs.",
    tag: "Exclusive"
  },
];

export default function ServicesSection() {
  return (
    <section className="relative py-12 md:py-20 bg-[#0D1B2A] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header - Very Tight Spacing */}
        <div className="text-center mb-10 md:mb-14">
          <p className="font-mono text-[9px] text-gold uppercase tracking-[0.4em] font-bold mb-3">Our Core Pillars</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
            Strategic <span className="text-gold italic">Advantage</span>
          </h2>
        </div>

        {/* 3-Column Grid */}
        <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden shadow-2xl mb-10">
          {topServices.map(({ icon: Icon, title, desc, tag }) => (
            <div 
              key={title} 
              className="group relative bg-[#0D1B2A] p-6 md:p-8 transition-all duration-500 hover:bg-white/[0.03]"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gold transition-all duration-500 group-hover:w-full" />
              
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 rounded-sm bg-gold/5 flex items-center justify-center border border-gold/10 group-hover:border-gold/40 transition-colors">
                    <Icon size={20} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[8px] uppercase tracking-widest text-gold/60">
                    {tag}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
                  {title}
                </h3>
                
                <p className="text-white/50 text-xs leading-relaxed mb-6">
                  {desc}
                </p>

                <Link 
                  href="/services" 
                  className="mt-auto inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 group-hover:text-gold transition-all"
                >
                  Explore Pillar <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA - Minimalist */}
        <div className="flex flex-col items-center">
          <Link 
            href="/services" 
            className="px-8 py-4 border border-gold/30 text-gold text-[10px] font-bold uppercase tracking-[0.3em] rounded-sm hover:bg-gold hover:text-[#0D1B2A] transition-all"
          >
            View Full Service Menu
          </Link>
          <div className="flex items-center gap-2 mt-6 opacity-20">
            <ShieldCheck size={12} className="text-white" />
            <p className="text-[9px] font-mono uppercase tracking-widest">Amani Standard Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
}