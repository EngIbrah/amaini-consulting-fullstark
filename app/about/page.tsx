import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { CheckCircle, Award, Users, Target, ArrowRight } from "lucide-react";

const milestones = [
  { year: "2012", title: "Founded first consultancy", desc: "Started a small consulting firm in Dar es Salaam with 3 clients." },
  { year: "2015", title: "Expanded to Kenya & Uganda", desc: "Grew team to 12 consultants, serving SMEs across East Africa." },
  { year: "2018", title: "Launched Mastermind Program", desc: "First cohort of 20 entrepreneurs — 18 grew revenue by over 50%." },
  { year: "2021", title: "Amani Consulting rebranded", desc: "Focused exclusively on high-impact 1-on-1 coaching and digital programs." },
  { year: "2024", title: "200+ clients coached", desc: "Over TZS 2.5 billion in combined client revenue growth." },
];

const values = [
  { icon: Target, title: "Practicality First", desc: "Every framework, every strategy is tested in the real Tanzanian business environment — not imported from Western textbooks." },
  { icon: Users, title: "Relationship Driven", desc: "Coaching is a relationship. We invest deeply in understanding each client's unique situation before offering any advice." },
  { icon: Award, title: "Results Accountability", desc: "We track progress. If something isn't working, we say so and pivot. We are accountable to outcomes, not hours billed." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">Our Story</p>
            <h1 className="font-display text-6xl font-semibold text-white mb-6 leading-tight">
              Built in Tanzania,<br /><span className="text-gold italic">For Tanzania</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              Amani Consulting was born from frustration — the frustration of watching capable Tanzanian entrepreneurs fail not because of lack of talent, but lack of the right guidance.
            </p>
          </div>
        </section>

        {/* Bio */}
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80" alt="Dr. Amani" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-navy rounded-xl p-5 shadow-2xl">
                <p className="font-mono text-3xl text-gold">12+</p>
                <p className="text-white/70 text-xs mt-1">Years of impact</p>
              </div>
            </div>
            <div>
              <h2 className="font-display text-5xl font-semibold text-navy mb-5">Dr. Amani Mwangi</h2>
              <p className="text-slate leading-relaxed mb-4">
                Growing up in a family of small business owners in Dar es Salaam, Dr. Amani saw firsthand how the right advice at the right moment could be the difference between a thriving business and a closed one. She pursued an MBA at the University of Nairobi, returned to Tanzania, and spent a decade in corporate leadership before realising her calling was helping others build and grow.
              </p>
              <p className="text-slate leading-relaxed mb-6">
                Today she works with a small number of clients at a time — always personal, always deep, always focused on measurable results. Her coaching philosophy: fix the leader first, and the business follows.
              </p>
              <ul className="space-y-3 mb-8">
                {["MBA, University of Nairobi", "ICF Certified Coach (PCC Level)", "Former COO, Serengeti Capital", "Board Advisor, TanzaniaTech Hub"].map((c) => (
                  <li key={c} className="flex items-center gap-3 text-sm">
                    <CheckCircle size={16} className="text-gold flex-shrink-0" />
                    <span className="text-navy font-medium">{c}</span>
                  </li>
                ))}
              </ul>
              <Link href="/book" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold px-8 py-4 rounded-full transition-all">
                Work with Dr. Amani <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-navy">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-display text-4xl font-semibold text-white text-center mb-12">Our Journey</h2>
            <div className="relative">
              <div className="absolute left-16 top-0 bottom-0 w-px bg-gold/20" />
              <div className="space-y-10">
                {milestones.map((m) => (
                  <div key={m.year} className="flex gap-8">
                    <div className="w-24 flex-shrink-0 text-right">
                      <span className="font-mono text-gold text-sm">{m.year}</span>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-gold border-2 border-navy" />
                      <h3 className="font-display text-xl font-semibold text-white mb-1">{m.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-4xl font-semibold text-navy text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-7 border border-navy/5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy mb-2">{title}</h3>
                  <p className="text-slate text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
