"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle, Send } from "lucide-react";
import { createMessage } from "@/lib/supabase";

export default function ContactSection() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ full_name: "", email: "", subject: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await createMessage(form);
    setDone(true);
    setLoading(false);
  }

  return (
    <section className="py-24 bg-navy" id="contact">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
        <div>
          <p className="font-mono text-xs text-gold uppercase tracking-widest mb-3">Get in Touch</p>
          <h2 className="font-display text-5xl font-semibold text-white mb-5">Let's Start a<br /><span className="text-gold italic">Conversation</span></h2>
          <p className="text-white/60 leading-relaxed mb-8">
            Whether you're ready to start coaching or just want to learn more, we'd love to hear from you.
          </p>

          <div className="space-y-5">
            {[[Phone, "+255 712 345 678", "Call or WhatsApp"], [Mail, "hello@amaniconsulting.co.tz", "Email us"], [MapPin, "Dar es Salaam, Tanzania", "Our location"]].map(([Icon, val, label], i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs font-mono uppercase tracking-wide">{label as string}</p>
                  <p className="text-white text-sm font-medium">{val as string}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {done ? (
            <div className="h-full flex items-center justify-center text-center">
              <div>
                <CheckCircle size={56} className="text-green-400 mx-auto mb-4" />
                <h3 className="font-display text-3xl text-white mb-2">Message Sent!</h3>
                <p className="text-white/60">We'll respond within 24 hours.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[["full_name","Full Name","text"],["email","Email Address","email"],["subject","Subject","text"]].map(([k,p,t]) => (
                <input key={k} type={t} placeholder={p} value={form[k as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={k !== "subject"}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold" />
              ))}
              <textarea
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold resize-none"
              />
              <button type="submit" disabled={loading}
                className="w-full bg-gold hover:bg-gold-light text-navy font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-60">
                <Send size={16} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
