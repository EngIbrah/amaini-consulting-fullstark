"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { CheckCircle, Award, Users, Target, ArrowRight } from "lucide-react";

const milestones = [
  { year: "2012", title: "Founded first consultancy in Dar es Salaam", desc: "Started a small advisory practice working with local SMEs struggling with cash flow and growth clarity." },
  { year: "2015", title: "Expanded across East Africa", desc: "Worked with businesses in Kenya and Uganda, supporting cross-border SME growth and market entry." },
  { year: "2018", title: "Launched Executive Mastermind Program", desc: "First cohort of 20 entrepreneurs — majority achieved significant revenue growth through structured systems and execution discipline." },
  { year: "2021", title: "Amani Consulting repositioned", desc: "Shifted focus to high-impact 1-on-1 executive coaching for serious business owners and founders." },
  { year: "2024", title: "200+ entrepreneurs supported", desc: "Clients collectively scaled beyond TZS 2.5B in measurable revenue improvements and operational efficiency gains." },
];

const values = [
  {
    icon: Target,
    title: "Practical Solutions Only",
    desc: "Every strategy is built from real Tanzanian and East African market conditions — not imported theories that ignore local constraints."
  },
  {
    icon: Users,
    title: "Deep Business Relationships",
    desc: "We work closely with founders, understanding their cash flow cycles, team structure, and market realities before advising."
  },
  {
    icon: Award,
    title: "Measured Business Outcomes",
    desc: "Success is defined by revenue growth, stability, and execution clarity — not meetings or consultations."
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* HERO */}
        <section className="pt-32 pb-20 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">
              Our Story
            </p>

            <h1 className="font-display text-6xl font-semibold text-white mb-6 leading-tight">
              Built in Tanzania,<br />
              <span className="text-gold italic">For Tanzanian Businesses</span>
            </h1>

            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              Amani Consulting was created after years of seeing capable entrepreneurs in Tanzania struggle — not because of lack of ambition, but because of missing practical guidance, systems, and execution structure.
            </p>
          </div>
        </section>

        {/* BIO */}
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

            {/* IMAGE */}
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="/images/coach-about.png"
                  alt="Dr. Rehema"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -right-5 bg-navy rounded-xl p-5 shadow-2xl">
                <p className="font-mono text-3xl text-gold">12+</p>
                <p className="text-white/70 text-xs mt-1">Years in East African markets</p>
              </div>
            </div>

            {/* TEXT */}
            <div>
              <h2 className="font-display text-5xl font-semibold text-navy mb-5">
                Dr. Rehema Amani
              </h2>

              <p className="text-slate leading-relaxed mb-4">
                Raised in Dar es Salaam in a family of small business owners, Dr. Amani experienced firsthand how most businesses in Tanzania do not fail due to lack of effort — but due to lack of structured thinking, pricing clarity, and operational systems.
              </p>

              <p className="text-slate leading-relaxed mb-6">
                After completing an MBA at the University of Nairobi and working in senior leadership roles in East African firms, she returned to focus on helping Tanzanian entrepreneurs build businesses that are stable, scalable, and profitable.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "MBA, University of Dar es salaam",
                  "ICF Certified Executive Coach",
                  "Former COO, Serengeti Capital Group",
                  "Advisor to East African SMEs"
                ].map((c) => (
                  <li key={c} className="flex items-center gap-3 text-sm">
                    <CheckCircle size={16} className="text-gold flex-shrink-0" />
                    <span className="text-navy font-medium">{c}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold px-8 py-4 rounded-full transition-all"
              >
                Work with Dr. Amani <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="py-20 bg-navy">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-display text-4xl font-semibold text-white text-center mb-12">
              Our Journey
            </h2>

            <div className="relative">
              <div className="absolute left-16 top-0 bottom-0 w-px bg-gold/20" />

              <div className="space-y-10">
                {milestones.map((m) => (
                  <div key={m.year + m.title} className="flex gap-8">
                    <div className="w-24 flex-shrink-0 text-right">
                      <span className="font-mono text-gold text-sm">{m.year}</span>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-gold border-2 border-navy" />
                      <h3 className="font-display text-xl font-semibold text-white mb-1">
                        {m.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-4xl font-semibold text-navy text-center mb-12">
              Our Values
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {values.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-7 border border-navy/5 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy mb-2">
                    {title}
                  </h3>
                  <p className="text-slate text-sm leading-relaxed">
                    {desc}
                  </p>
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