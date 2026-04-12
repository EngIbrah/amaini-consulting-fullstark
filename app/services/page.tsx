"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Users,
  TrendingUp,
  Target,
  Lightbulb,
  BarChart3,
  Globe,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "1-on-1 Business Coaching",
    tagline: "Personalised. Intensive. Results-driven.",
    price: "From TZS 800,000 / month",
    desc: "Work directly with Dr. Amani on your specific business challenges. Sessions are 90 minutes, twice monthly.",
    includes: [
      "2× 90-min monthly sessions",
      "WhatsApp support between sessions",
      "Custom growth roadmap",
      "Monthly progress review",
    ],
    ideal: "Established business owners ready to scale",
  },
  {
    icon: TrendingUp,
    title: "Revenue Growth Sprint",
    tagline: "90 days. One goal. Measurable results.",
    price: "TZS 2,500,000 / 3 months",
    desc: "Intensive 3-month engagement focused on unlocking revenue growth through systems and clarity.",
    includes: [
      "Weekly 60-min sessions",
      "Revenue audit",
      "Sales process redesign",
      "Pricing strategy overhaul",
    ],
    ideal: "Businesses stuck at a revenue plateau",
  },
  {
    icon: Target,
    title: "Leadership Development",
    tagline: "Lead better. Grow faster.",
    price: "From TZS 600,000 / month",
    desc: "Level up your leadership: decision-making, delegation, and team performance.",
    includes: [
      "Monthly sessions",
      "Leadership assessment",
      "360° feedback",
      "Accountability check-ins",
    ],
    ideal: "Entrepreneurs managing teams of 5+",
  },
  {
    icon: Globe,
    title: "Group Mastermind",
    tagline: "Learn together. Grow together.",
    price: "TZS 350,000 / month",
    desc: "Join a curated group of Tanzanian founders solving real business challenges together.",
    includes: [
      "Monthly group session",
      "1-on-1 check-in",
      "Peer accountability",
      "Guest speakers",
    ],
    ideal: "Entrepreneurs who thrive in community",
  },
  {
    icon: Lightbulb,
    title: "Startup Acceleration",
    tagline: "From idea to first TZS 10M.",
    price: "TZS 1,200,000 / 3 months",
    desc: "Validate your idea, acquire customers, and build a strong foundation.",
    includes: [
      "Bi-weekly sessions",
      "Business model validation",
      "Go-to-market strategy",
      "Pitch guidance",
    ],
    ideal: "Founders with 0–2 years in business",
  },
  {
    icon: BarChart3,
    title: "VIP Strategy Day",
    tagline: "One day. Full clarity.",
    price: "TZS 3,500,000 ",
    desc: "Full-day deep dive into your entire business structure and strategy.",
    includes: [
      "6-hour session",
      "Full business audit",
      "Strategic roadmap",
      "Action plan",
    ],
    ideal: "Senior business owners needing clarity",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="pt-32 pb-16 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">
              What We Offer
            </p>

            <h1 className="font-display text-5xl md:text-6xl font-semibold text-white mb-5 leading-tight">
              Services Built for<br />
              <span className="text-gold italic">Your Stage</span>
            </h1>

            <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              All programs are designed for Tanzanian and East African business realities — practical, direct, and execution-focused.
            </p>
          </div>
        </section>

        {/* SERVICES GRID (COMPACTED) */}
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map(
                ({ icon: Icon, title, tagline, price, desc, includes, ideal }) => (
                  <div
                    key={title}
                    className="bg-white rounded-xl border border-navy/10 shadow-sm flex flex-col overflow-hidden hover:shadow-md transition-all"
                  >
                    {/* HEADER */}
                    <div className="bg-navy p-4">
                      <div className="w-9 h-9 rounded-md bg-gold/10 flex items-center justify-center mb-3">
                        <Icon size={18} className="text-gold" />
                      </div>

                      <h3 className="font-display text-xl font-semibold text-white">
                        {title}
                      </h3>

                      <p className="text-gold text-xs italic mt-1">
                        {tagline}
                      </p>
                    </div>

                    {/* BODY */}
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="font-mono text-xs font-medium text-navy mb-2">
                        {price}
                      </p>

                      <p className="text-slate text-xs leading-relaxed mb-4">
                        {desc}
                      </p>

                      {/* INCLUDES */}
                      <div className="mb-4 flex-1">
                        <p className="text-[10px] font-mono text-navy/40 uppercase tracking-widest mb-2">
                          Included
                        </p>

                        <ul className="space-y-1.5">
                          {includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-navy"
                            >
                              <CheckCircle
                                size={12}
                                className="text-gold flex-shrink-0 mt-0.5"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* IDEAL */}
                      <div className="bg-gold/5 border border-gold/20 rounded-md px-3 py-2 mb-4">
                        <p className="text-[10px] text-slate">
                          Ideal for:{" "}
                          <span className="font-medium text-navy">
                            {ideal}
                          </span>
                        </p>
                      </div>

                      {/* CTA */}
                      <Link
                        href="/book"
                        className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold py-2.5 rounded-lg transition-all text-xs"
                      >
                        Apply Now <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 bg-navy text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">
              Not Sure Which Program?
            </h2>

            <p className="text-white/60 mb-6 text-sm md:text-base">
              Book a free 30-minute strategy call and get clear direction.
            </p>

            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold px-8 py-3 rounded-full transition-all"
            >
              Book Free Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}