"use client";
import { useState } from "react";
import { CheckCircle, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { createBooking } from "@/lib/supabase";

const STAGES = ["Just starting out", "Early stage (0–2 years)", "Growing (2–5 years)", "Scaling (5+ years)", "Corporate"];
const CHALLENGES = ["Revenue & Sales", "Team & Leadership", "Operations", "Marketing", "Finance", "Strategy"];
const REFERRALS = ["Google", "Social Media", "Friend", "Podcast", "Event", "Other"];

const STEPS = ["Contact", "Business", "Challenge"];

export default function BookingSection() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "",
    business_name: "", business_stage: "",
    challenge: "", referral: "",
  });

  const set = (k: string, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    // Clear errors when user types
    setErrors([]);
  };

  const validate = () => {
    if (step === 0) {
      if (!form.full_name || !form.email || !form.phone) return "Please fill all contact fields.";
      if (!form.email.includes("@")) return "Please enter a valid email.";
    }
    if (step === 1) {
      if (!form.business_name || !form.business_stage) return "Please provide business details.";
    }
    if (step === 2) {
      if (!form.challenge || !form.referral) return "Please select a challenge and referral source.";
    }
    return null;
  };

  const nextStep = () => {
    const error = validate();
    if (error) {
      setErrors([error]);
      return;
    }
    setStep(step + 1);
  };

  async function handleSubmit() {
    const error = validate();
    if (error) {
      setErrors([error]);
      return;
    }
    setLoading(true);
    try {
        await createBooking(form);
        setDone(true);
    } catch (err) {
        setErrors(["Something went wrong. Please try again."]);
    } finally {
        setLoading(false);
    }
  }

  if (done) {
    return (
      <section className="py-24 bg-cream" id="book">
        <div className="max-w-lg mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="font-display text-4xl font-semibold text-navy mb-3">Booking Received!</h2>
          <p className="text-slate text-sm sm:text-base">Dr. Amani will reach out within 24 hours to confirm your consultation. Keep an eye on your WhatsApp and email.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-24 bg-cream" id="book">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="font-mono text-[10px] sm:text-xs text-gold uppercase tracking-widest mb-3 font-bold">Free Consultation</p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-navy mb-3">Book Your<br /><span className="text-gold italic">Strategy Call</span></h2>
          <p className="text-slate text-sm sm:text-base max-w-sm mx-auto">30 minutes. No obligation. Walk away with clarity on your next move.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-all ${i <= step ? "bg-gold text-navy shadow-lg shadow-gold/20" : "bg-navy/5 text-navy/30"}`}>
                {i < step ? <CheckCircle size={14} /> : i + 1}
              </div>
              <span className={`text-[10px] uppercase tracking-tighter hidden sm:block font-bold ${i <= step ? "text-navy" : "text-navy/20"}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`h-[1px] flex-1 ${i < step ? "bg-gold" : "bg-navy/10"}`} />}
            </div>
          ))}
        </div>

        {/* Form Card - Dark UI */}
        <div className="bg-navy rounded-2xl p-6 sm:p-10 shadow-2xl border border-white/5 relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/5 rounded-full blur-3xl" />

          {errors.length > 0 && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-red-400 text-xs font-medium text-center">{errors[0]}</p>
            </div>
          )}

          {step === 0 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-6">Tell us about yourself</h3>
              {[["full_name","Full Name","text"],["email","Email Address","email"],["phone","Phone / WhatsApp","tel"]].map(([k,p,t]) => (
                <div key={k}>
                    <label className="text-[10px] font-mono text-gold uppercase tracking-widest mb-1.5 block ml-1">{p}</label>
                    <input type={t} placeholder={p} value={form[k as keyof typeof form]}
                      onChange={(e) => set(k, e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-gold transition-all" />
                </div>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-2">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">About your business</h3>
              <div>
                <label className="text-[10px] font-mono text-gold uppercase tracking-widest mb-1.5 block ml-1">Business Name</label>
                <input type="text" placeholder="e.g. Acme Ltd" value={form.business_name}
                  onChange={(e) => set("business_name", e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-gold transition-all" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gold uppercase tracking-widest mb-3 ml-1">Business Stage</p>
                <div className="grid grid-cols-2 gap-2">
                  {STAGES.map((s) => (
                    <button key={s} onClick={() => set("business_stage", s)}
                      className={`text-left text-[11px] sm:text-xs px-3 py-3 rounded-xl border transition-all ${form.business_stage === s ? "border-gold bg-gold/10 text-gold font-bold" : "border-white/5 bg-white/5 text-white/50 hover:border-white/20"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-2">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">Your biggest challenge</h3>
              <div className="grid grid-cols-2 gap-2">
                {CHALLENGES.map((c) => (
                  <button key={c} onClick={() => set("challenge", c)}
                    className={`text-[11px] sm:text-xs px-3 py-3 rounded-xl border transition-all text-center ${form.challenge === c ? "border-gold bg-gold/10 text-gold font-bold" : "border-white/5 bg-white/5 text-white/50 hover:border-white/20"}`}>
                    {c}
                  </button>
                ))}
              </div>
              <div>
                <p className="text-[10px] font-mono text-gold uppercase tracking-widest mb-3 ml-1">How did you hear about us?</p>
                <div className="grid grid-cols-3 gap-2">
                  {REFERRALS.map((r) => (
                    <button key={r} onClick={() => set("referral", r)}
                      className={`text-[10px] px-2 py-2.5 rounded-lg border transition-all text-center ${form.referral === r ? "border-gold bg-gold/10 text-gold font-bold" : "border-white/5 bg-white/5 text-white/50 hover:border-white/20"}`}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/10">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-white/40 hover:text-white text-xs font-bold transition-colors">
                <ArrowLeft size={14} /> Back
              </button>
            ) : <div />}

            <button 
                onClick={step === 2 ? handleSubmit : nextStep} 
                disabled={loading}
                className="bg-gold hover:bg-white text-navy font-bold px-8 py-4 rounded-full flex items-center gap-2 transition-all shadow-xl shadow-gold/10 disabled:opacity-50 text-xs uppercase tracking-widest"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <>
                    {step === 2 ? "Confirm Booking" : "Next Step"} 
                    <ArrowRight size={14} />
                </>
              )}
            </button>
          </div>
        </div>
        <p className="text-center mt-6 text-navy/30 text-[9px] font-mono uppercase tracking-widest">Secure & Confidential Strategy Session</p>
      </div>
    </section>
  );
}