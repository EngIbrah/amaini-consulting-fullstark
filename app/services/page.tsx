import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { ArrowRight, CheckCircle, Users, TrendingUp, Target, Lightbulb, BarChart3, Globe } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "1-on-1 Business Coaching",
    tagline: "Personalised. Intensive. Results-driven.",
    price: "From TZS 800,000 / month",
    desc: "Work directly with Dr. Amani on your specific business challenges. Sessions are 90 minutes, twice monthly, with unlimited WhatsApp support between sessions.",
    includes: ["2× 90-min monthly sessions", "WhatsApp support between sessions", "Custom growth roadmap", "Monthly progress review", "Resource library access"],
    ideal: "Established business owners ready to scale",
  },
  {
    icon: TrendingUp,
    title: "Revenue Growth Sprint",
    tagline: "90 days. One goal. Measurable results.",
    price: "TZS 2,500,000 / 3 months",
    desc: "An intensive 3-month engagement focused entirely on growing your revenue. We identify your top 3 growth levers and build systems around each one.",
    includes: ["Weekly 60-min sessions", "Revenue audit & diagnostics", "Sales process redesign", "Pricing strategy overhaul", "Post-sprint review session"],
    ideal: "Businesses stuck at a revenue plateau",
  },
  {
    icon: Target,
    title: "Leadership Development",
    tagline: "Lead better. Grow faster.",
    price: "From TZS 600,000 / month",
    desc: "For entrepreneurs who need to level up as leaders. Covers decision making, team management, delegation, difficult conversations, and executive presence.",
    includes: ["Monthly 90-min sessions", "Leadership style assessment", "360° feedback process", "Reading & practice assignments", "Accountability check-ins"],
    ideal: "Entrepreneurs managing teams of 5+",
  },
  {
    icon: Globe,
    title: "Group Mastermind",
    tagline: "Learn together. Grow together.",
    price: "TZS 350,000 / month",
    desc: "Join a curated group of 8–12 Tanzanian business owners. Monthly group sessions plus monthly 1-on-1 with Dr. Amani. Applications reviewed quarterly.",
    includes: ["Monthly group session (3 hours)", "Monthly 1-on-1 check-in", "Peer accountability partners", "Guest speaker sessions", "Private WhatsApp community"],
    ideal: "Entrepreneurs who thrive in community",
  },
  {
    icon: Lightbulb,
    title: "Startup Acceleration",
    tagline: "From idea to first TZS 10M.",
    price: "TZS 1,200,000 / 3 months",
    desc: "Designed for founders in the first two years. Validate your model, find your first clients, build with limited resources, and avoid the most common early mistakes.",
    includes: ["Bi-weekly coaching sessions", "Business model validation", "Go-to-market strategy", "Pitch deck feedback", "Investor readiness preparation"],
    ideal: "Founders with 0–2 years in business",
  },
  {
    icon: BarChart3,
    title: "VIP Strategy Day",
    tagline: "One full day. Entire business covered.",
    price: "TZS 3,500,000 / day",
    desc: "A full-day intensive with Dr. Amani in person. We audit your entire business, identify the biggest opportunities and threats, and build a 12-month strategic plan.",
    includes: ["6-hour in-person session", "Business audit across all functions", "12-month strategic roadmap", "Priority action list", "30-day follow-up call"],
    ideal: "Senior business owners needing clarity",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">What We Offer</p>
            <h1 className="font-display text-6xl font-semibold text-white mb-6 leading-tight">
              Services Built for<br /><span className="text-gold italic">Your Stage</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              Every service is priced in Tanzanian Shillings and designed around the realities of doing business in East Africa. No cookie-cutter programs.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map(({ icon: Icon, title, tagline, price, desc, includes, ideal }) => (
                <div key={title} className="bg-white rounded-2xl border border-navy/8 shadow-sm flex flex-col overflow-hidden">
                  <div className="bg-navy p-6">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mb-4">
                      <Icon size={20} className="text-gold" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white mb-1">{title}</h3>
                    <p className="text-gold text-sm italic">{tagline}</p>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="font-mono text-sm font-medium text-navy mb-3">{price}</p>
                    <p className="text-slate text-sm leading-relaxed mb-5">{desc}</p>
                    <div className="mb-5 flex-1">
                      <p className="text-xs font-mono text-navy/40 uppercase tracking-widest mb-3">What's Included</p>
                      <ul className="space-y-2">
                        {includes.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-navy">
                            <CheckCircle size={14} className="text-gold flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-gold/5 border border-gold/20 rounded-lg px-3 py-2 mb-5">
                      <p className="text-xs text-slate">Ideal for: <span className="font-medium text-navy">{ideal}</span></p>
                    </div>
                    <Link href="/book" className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold py-3 rounded-xl transition-all text-sm">
                      Apply Now <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-navy text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-display text-4xl font-semibold text-white mb-4">Not Sure Which Program?</h2>
            <p className="text-white/60 mb-8">Book a free 30-minute strategy call and Dr. Amani will recommend the right fit for you.</p>
            <Link href="/book" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold px-10 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-gold/30">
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
