"use client";

import { useState } from "react";
import { Download, CheckCircle2, FileText, ArrowRight, ShieldCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function LeadMagnet() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState({ full_name: "", email: "" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.full_name || !form.email) return;
    
    setLoading(true);

    try {
      const { error } = await supabase
        .from("leads")
        .insert([
          { 
            full_name: form.full_name, 
            email: form.email, 
            source: "business_blueprint_tz" 
          }
        ]);

      if (error) throw error;

      setStep("success");
      
      const link = document.createElement("a");
      link.href = "/downloads/tanzania-business-growth-blueprint.pdf";
      link.download = "Tanzania-Business-Growth-Blueprint.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err: any) {
      console.error("Submission error:", err.message);
      alert("Unable to submit. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative py-12 md:py-24 bg-[#020617] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(201,151,58,0.05),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6">
        <div className="bg-[#0a1420] border border-white/10 rounded-sm overflow-hidden shadow-2xl">
          
          <div className="grid lg:grid-cols-2 items-stretch">
            
            {/* Left Column: Education */}
            <div className="p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent">
              <div className="flex items-center gap-3 mb-6 md:mb-10">
                <div className="w-10 h-10 rounded-sm bg-gold flex items-center justify-center">
                  <FileText size={18} className="text-navy" strokeWidth={2.5} />
                </div>
                <span className="font-mono text-[10px] md:text-xs text-white uppercase tracking-[0.3em] font-black">
                  Free Business Resource (Tanzania)
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Simple Guide to <br />
                <span className="text-gold italic font-medium">Grow Your Business</span>
              </h2>

              <div className="space-y-4">
                {[
                  "Identify what is stopping your business growth",
                  "Improve sales and customer consistency",
                  "Build simple systems to run your business daily",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={14} className="text-gold flex-shrink-0" />
                    <span className="text-white/80 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="p-8 md:p-16 bg-black/20 flex flex-col justify-center">
              {step === "form" ? (
                <div className="animate-fade-up">
                  <div className="mb-6 md:mb-8">
                    <h3 className="text-white text-xl font-bold mb-1">
                      Download Free Guide
                    </h3>
                    <p className="text-white/30 text-[9px] uppercase tracking-widest font-mono">
                      Instant Access PDF
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-gold uppercase tracking-widest font-bold ml-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. John Mwita"
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        required
                        className="w-full bg-white/[0.03] border border-white/10 rounded-sm px-4 py-3.5 text-white placeholder-white/10 text-sm focus:outline-none focus:border-gold/50 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-gold uppercase tracking-widest font-bold ml-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.co.tz"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className="w-full bg-white/[0.03] border border-white/10 rounded-sm px-4 py-3.5 text-white placeholder-white/10 text-sm focus:outline-none focus:border-gold/50 transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group w-full mt-4 bg-gold hover:bg-white text-navy font-black py-4 md:py-5 rounded-sm flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                      ) : (
                        <>
                          <span className="uppercase tracking-[0.2em] text-[10px]">
                            Download Guide
                          </span>
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 mt-6 opacity-30">
                      <ShieldCheck size={12} className="text-white" />
                      <p className="text-[9px] text-white font-mono uppercase tracking-widest">
                        Your data is safe & private
                      </p>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6 animate-fade-up">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/30">
                    <Download className="text-gold animate-bounce" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Download Ready</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-8">
                    The guide has been downloaded and sent to <span className="text-gold font-bold">{form.email}</span>.
                  </p>
                  <button 
                    onClick={() => setStep("form")} 
                    className="text-white/20 hover:text-gold text-[9px] font-mono uppercase tracking-widest underline underline-offset-4"
                  >
                    Go Back
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}