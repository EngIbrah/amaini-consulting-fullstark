import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ContactSection from "@/components/sections/ContactSection";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-8 bg-navy">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">Get in Touch</p>
            <h1 className="font-display text-6xl font-semibold text-white mb-4 leading-tight">
              Let's Start a<br /><span className="text-gold italic">Conversation</span>
            </h1>
          </div>
        </section>
        <ContactSection />
        <section className="py-12 bg-cream">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[[Phone, "+255 712 345 678", "Phone / WhatsApp"], [Mail, "hello@amaniconsulting.co.tz", "Email"], [MapPin, "Dar es Salaam, TZ", "Location"], [Clock, "Mon–Fri, 8am–6pm", "Office Hours"]].map(([Icon, val, label], i) => (
                <div key={i} className="bg-white rounded-xl p-5 text-center border border-navy/8 shadow-sm">
                  <Icon size={20} className="text-gold mx-auto mb-2" />
                  <p className="text-xs font-mono text-slate/60 uppercase tracking-wide mb-1">{label as string}</p>
                  <p className="text-sm font-medium text-navy">{val as string}</p>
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
