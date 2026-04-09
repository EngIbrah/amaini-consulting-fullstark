"use client";
import Link from "next/link";
import { ArrowRight, BookOpen, Video, FileText, Package, ShoppingBag } from "lucide-react";

const PRODUCT_TYPES = [
  { icon: BookOpen, label: "E-Books", desc: "Strategy manuals" },
  { icon: Video, label: "Courses", desc: "Video programs" },
  { icon: FileText, label: "Templates", desc: "Business tools" },
  { icon: Package, label: "Bundles", desc: "Curated packs" },
];

export default function StoreSectionPreview() {
  return (
    <section className="py-16 md:py-20 bg-[#0D1B2A] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          
          {/* Content: Takes up 2 columns */}
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 text-gold text-[10px] font-mono uppercase tracking-[0.3em] mb-4">
              <ShoppingBag size={14} />
              Knowledge Store
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Learn at Your <br />
              <span className="text-gold italic">Own Pace</span>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-sm">
              Digital frameworks and tools built from 12 years of coaching. Practical, affordable, and designed for the local market.
            </p>
            <Link href="/store" className="group inline-flex items-center gap-3 text-white text-[11px] font-bold uppercase tracking-widest border-b border-gold/50 pb-1 hover:text-gold transition-all">
              Browse the Store <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Grid: Takes up 3 columns */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-3 md:gap-4">
            {PRODUCT_TYPES.map(({ icon: Icon, label, desc }) => (
              <div 
                key={label} 
                className="bg-white/[0.02] border border-white/10 rounded-sm p-4 md:p-6 hover:border-gold/40 transition-all group"
              >
                <div className="w-8 h-8 rounded-sm bg-gold/5 flex items-center justify-center mb-3 border border-gold/10">
                  <Icon size={16} className="text-gold" />
                </div>
                <h4 className="font-bold text-white text-sm mb-1 group-hover:text-gold transition-colors">
                  {label}
                </h4>
                <p className="text-white/30 text-[10px] md:text-xs leading-tight">
                  {desc}
                </p>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}