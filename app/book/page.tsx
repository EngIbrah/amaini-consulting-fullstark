import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BookingSection from "@/components/sections/BookingSection";
import { CheckCircle } from "lucide-react";

export default function BookPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-8 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">Free Strategy Call</p>
            <h1 className="font-display text-6xl font-semibold text-white mb-4 leading-tight">
              Book Your<br /><span className="text-gold italic">30-Minute Call</span>
            </h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">No obligation. No sales pitch. Just clarity on what your business needs most right now.</p>
          </div>
        </section>

        <section className="py-8 bg-navy border-b border-white/10">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex flex-wrap justify-center gap-6">
              {["We review your submission within 24 hours", "Dr. Amani personally calls you back", "You get a clear next step regardless"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/60 text-sm">
                  <CheckCircle size={14} className="text-gold" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookingSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
