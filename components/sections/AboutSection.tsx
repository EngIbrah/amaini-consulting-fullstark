import Link from "next/link";
import Image from "next/image";

import { CheckCircle, ArrowRight } from "lucide-react";

export default function AboutSection() {
  const credentials = [
    "MBA, University of Dar es Salaam",
    "Certified Business Coach (ICF)",
    "10+ Years Supporting Tanzanian Businesses",
    "Worked with 50+ SMEs Across Tanzania",
  ];

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden">
            <Image
              src="/images/coach-about.png"
              alt="Dr Rehema Amani"
              className="w-full h-full object-cover"
              width={600}
              height={800}
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-navy rounded-xl p-5 shadow-2xl max-w-[200px]">
            <p className="font-mono text-4xl text-gold font-medium">10+</p>
            <p className="text-white/70 text-sm mt-1 leading-tight">Years working with local businesses</p>
          </div>
        </div>

        <div>
          <p className="font-mono text-xs text-gold uppercase tracking-widest mb-3">Meet Your Coach</p>
          <h2 className="font-display text-5xl font-semibold text-navy mb-6 leading-tight">
            Dr Rehema Amani
            <span className="block text-gold text-3xl italic mt-2">Business Growth Advisor</span>
          </h2>
          <p className="text-slate leading-relaxed mb-5">
            With over 10 years of experience working with small and medium businesses in Tanzania, 
            Dr Rehema helps entrepreneurs move from daily hustle to more structured and profitable operations.
          </p>
          <p className="text-slate leading-relaxed mb-8">
            Based in Dar es Salaam, she understands the real challenges of running a business locally — 
            from managing cash flow, finding reliable customers, to building systems that keep the business running smoothly. 
            Her approach is practical, simple to apply, and focused on real results.
          </p>

          <ul className="space-y-3 mb-8">
            {credentials.map((c) => (
              <li key={c} className="flex items-center gap-3 text-navy">
                <CheckCircle size={18} className="text-gold flex-shrink-0" />
                <span className="text-sm font-medium">{c}</span>
              </li>
            ))}
          </ul>

          <Link href="/about" className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all">
            Full Story <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}