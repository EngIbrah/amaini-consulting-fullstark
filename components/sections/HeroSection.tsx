"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Star, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#0D1B2A] flex items-center overflow-hidden pt-20">
      {/* Background patterns & Accents */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #C9973A 1px, transparent 0)", backgroundSize: "40px 40px" }} 
        />
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(201,151,58,0.08),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Content */}
        <div className="animate-fade-up">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 border border-gold/20 bg-gold/5 text-gold text-[10px] font-mono uppercase tracking-[0.2em] px-4 py-2 rounded-sm mb-8">
            <Star size={12} fill="#C9973A" className="animate-pulse" />
            Tanzania's Premier Business Coach
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Scale Your <br />
            <span className="text-gold italic font-medium">Legacy</span> With <br />
            Expert Strategy.
          </h1>

          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-lg">
            We provide ambitious Tanzanian entrepreneurs with the systems, 
            leadership frameworks, and mindset shifts required to build 
            profitable, self-sustaining business empires.
          </p>

          {/* Social Proof Mini */}
          <div className="flex items-center gap-4 mb-10 border-l border-gold/30 pl-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-navy bg-navy-light flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gold/20 to-navy-light flex items-center justify-center text-[10px] text-gold font-mono">
                    TZ
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} fill="#C9973A" className="text-gold" />
                ))}
              </div>
              <p className="text-white/40 text-xs font-mono uppercase tracking-widest">
                Trusted by 200+ SMEs across Dar & Arusha
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            <Link 
              href="/book" 
              className="bg-gold hover:bg-gold-light text-navy font-bold uppercase tracking-widest text-xs px-8 py-5 rounded-sm inline-flex items-center gap-3 transition-all hover:-translate-y-1 shadow-xl shadow-gold/10"
            >
              Start Your Transformation
              <ArrowRight size={16} />
            </Link>
            <Link 
              href="/results" 
              className="group border border-white/10 hover:border-gold/50 text-white font-bold uppercase tracking-widest text-xs px-8 py-5 rounded-sm inline-flex items-center gap-3 transition-all"
            >
              <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                <Play size={10} fill="currentColor" className="ml-0.5" />
              </div>
              See Case Studies
            </Link>
          </div>
        </div>

        {/* Right Column: Local Image + Floating Stats */}
        <div className="relative animate-fade-up delay-200">
          <div className="relative w-full aspect-[4/5] rounded-sm overflow-hidden border border-white/5 shadow-2xl">
            {/* DEVELOPER NOTE: Place your image in /public/images/coach-hero.jpg 
              Ensure it is a high-quality vertical portrait.
            */}
            <Image
              src="/images/coach-hero.jpg"
              alt="Dr. Amani - Business Growth Coach"
              fill
              className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              priority
            />
            {/* Elegant Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60" />
          </div>

          {/* Floating Stat: Success Rate */}
          <div className="absolute -left-8 top-1/4 bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-fade-up delay-500">
            <div className="flex items-center gap-3 mb-1">
              <span className="font-mono text-4xl font-bold text-navy tracking-tighter">94%</span>
              <CheckCircle2 className="text-gold" size={20} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Growth Rate</p>
          </div>

          {/* Floating Stat: Revenue */}
          <div className="absolute -right-4 bottom-12 bg-navy-light border border-gold/20 p-6 shadow-2xl animate-fade-up delay-700">
            <p className="font-mono text-3xl font-bold text-gold mb-1">TZS 2.5B+</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Revenue Generated</p>
          </div>
        </div>
      </div>

      {/* Aesthetic Scroll Indicator */}
      <div className="absolute bottom-10 left-10 hidden xl:flex flex-col items-center gap-4">
        <div className="w-px h-24 bg-gradient-to-b from-gold to-transparent" />
        <span className="[writing-mode:vertical-lr] text-gold/40 font-mono text-[10px] uppercase tracking-[0.5em]">Scroll to explore</span>
      </div>
    </section>
  );
}