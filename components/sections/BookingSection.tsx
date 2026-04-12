"use client";
import { useState } from "react";
import { CheckCircle, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { createBooking } from "@/lib/supabase";

const STAGES = [
  "Just starting out",
  "Early stage (0–2 years)",
  "Growing (2–5 years)",
  "Established business (5+ years)",
  "Large company / Corporate"
];

const CHALLENGES = [
  "Sales & Revenue",
  "Team Building & Leadership",
  "Operations & Systems",
  "Marketing & Customer Growth",
  "Finance & Cashflow",
  "Business Strategy"
];

const REFERRALS = [
  "Google Search",
  "Social Media (Instagram/Facebook)",
  "Friend or Colleague",
  "Business Event",
  "Podcast / Video",
  "Other"
];

const STEPS = ["Contact Details", "Business Info", "Main Challenge"];

export default function BookingSection() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    business_name: "",
    business_stage: "",
    challenge: "",
    referral: "",
  });

  const set = (k: string, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors([]);
  };

  const validate = () => {
    if (step === 0) {
      if (!form.full_name || !form.email || !form.phone)
        return "Please complete your contact details.";
      if (!form.email.includes("@"))
        return "Please enter a valid email address.";
    }

    if (step === 1) {
      if (!form.business_name || !form.business_stage)
        return "Please provide your business information.";
    }

    if (step === 2) {
      if (!form.challenge || !form.referral)
        return "Please select your main challenge and how you heard about us.";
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
    } catch {
      setErrors(["Something went wrong. Please try again later."]);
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

          <h2 className="font-display text-4xl font-semibold text-navy mb-3">
            Booking Confirmed!
          </h2>

          <p className="text-slate text-sm sm:text-base">
            Your consultation request has been received. You will be contacted within 24 hours via WhatsApp or email to confirm your session.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-24 bg-cream" id="book">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="font-mono text-[10px] sm:text-xs text-gold uppercase tracking-widest mb-3 font-bold">
            Free Business Consultation
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-navy mb-3">
            Book Your <br />
            <span className="text-gold italic">Strategy Session</span>
          </h2>

          <p className="text-slate text-sm sm:text-base max-w-sm mx-auto">
            30 minutes with a business strategist. Get clarity on what is blocking your growth and next steps to scale.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                  i <= step
                    ? "bg-gold text-navy shadow-lg shadow-gold/20"
                    : "bg-navy/5 text-navy/30"
                }`}
              >
                {i < step ? <CheckCircle size={14} /> : i + 1}
              </div>

              <span
                className={`text-[10px] uppercase hidden sm:block font-bold ${
                  i <= step ? "text-navy" : "text-navy/20"
                }`}
              >
                {s}
              </span>

              {i < STEPS.length - 1 && (
                <div className={`h-[1px] flex-1 ${i < step ? "bg-gold" : "bg-navy/10"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-navy rounded-2xl p-6 sm:p-10 shadow-2xl border border-white/5 relative overflow-hidden">

          <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/5 rounded-full blur-3xl" />

          {errors.length > 0 && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400 text-xs text-center">{errors[0]}</p>
            </div>
          )}

          {/* STEP 1 */}
          {step === 0 && (
            <div className="space-y-4">
              <h3 className="text-white text-xl font-bold mb-6">
                Your Contact Information
              </h3>

              {[
                ["full_name", "Full Name", "text"],
                ["email", "Email Address", "email"],
                ["phone", "Phone / WhatsApp", "tel"],
              ].map(([k, p, t]) => (
                <div key={k}>
                  <label className="text-[10px] font-mono text-gold uppercase mb-1 block">
                    {p}
                  </label>
                  <input
                    type={t}
                    value={form[k as keyof typeof form]}
                    onChange={(e) => set(k, e.target.value)}
                    placeholder={p}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-white text-xl font-bold">
                Tell us about your business
              </h3>

              <input
                placeholder="Business Name (e.g. ABC Trading Ltd)"
                value={form.business_name}
                onChange={(e) => set("business_name", e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm"
              />

              <div className="grid grid-cols-2 gap-2">
                {STAGES.map((s) => (
                  <button
                    key={s}
                    onClick={() => set("business_stage", s)}
                    className={`text-xs p-3 rounded-xl border ${
                      form.business_stage === s
                        ? "border-gold text-gold bg-gold/10"
                        : "border-white/10 text-white/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-white text-xl font-bold">
                What is your biggest challenge?
              </h3>

              <div className="grid grid-cols-2 gap-2">
                {CHALLENGES.map((c) => (
                  <button
                    key={c}
                    onClick={() => set("challenge", c)}
                    className={`text-xs p-3 rounded-xl border ${
                      form.challenge === c
                        ? "border-gold text-gold bg-gold/10"
                        : "border-white/10 text-white/50"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {REFERRALS.map((r) => (
                  <button
                    key={r}
                    onClick={() => set("referral", r)}
                    className={`text-[10px] p-2 rounded-lg border ${
                      form.referral === r
                        ? "border-gold text-gold"
                        : "border-white/10 text-white/50"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* NAV */}
          <div className="flex justify-between mt-10 pt-8 border-t border-white/10">
            {step > 0 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="text-white/40 flex items-center gap-2"
              >
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={step === 2 ? handleSubmit : nextStep}
              disabled={loading}
              className="bg-gold text-navy px-8 py-4 rounded-full text-xs font-bold uppercase flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : step === 2 ? "Confirm Booking" : "Next Step"}
              {!loading && <ArrowRight size={14} />}
            </button>
          </div>
        </div>

        <p className="text-center mt-6 text-navy/30 text-[9px] uppercase">
          Confidential Business Consultation
        </p>
      </div>
    </section>
  );
}