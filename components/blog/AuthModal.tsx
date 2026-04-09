"use client";
import { useState } from "react";
import { X, Mail, Lock, User, Eye, EyeOff, Diamond } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  onClose: () => void;
  onSuccess: (user: any) => void;
}

export default function AuthModal({ onClose, onSuccess }: Props) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verifyMsg, setVerifyMsg] = useState("");

  const supabase = createClient();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) { setError(err.message); setLoading(false); return; }
    if (data.user) onSuccess(data.user);
    setLoading(false);
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });
    if (err) { setError(err.message); setLoading(false); return; }
    // If email confirmation is enabled in Supabase, show verify message
    if (data.user && !data.session) {
      setVerifyMsg("Check your email to confirm your account, then come back to comment.");
      setLoading(false);
      return;
    }
    if (data.user) onSuccess(data.user);
    setLoading(false);
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-sm bg-[#FDFCF9] rounded-2xl shadow-2xl overflow-hidden">

        {/* Gold top bar */}
        <div className="h-1 w-full bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                <Diamond size={16} className="text-gold" fill="#C9973A" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-navy">Join the Discussion</h2>
                <p className="text-navy/40 text-xs font-mono mt-0.5">Sign in to leave a comment</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-navy/20 hover:text-navy/60 transition-colors p-1"
            >
              <X size={18} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex bg-navy/[0.04] rounded-xl p-1 mb-6">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(""); setVerifyMsg(""); }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                  tab === t
                    ? "bg-white text-navy shadow-sm"
                    : "text-navy/30 hover:text-navy/60"
                }`}
              >
                {t === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          {/* Verify message */}
          {verifyMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono text-center">
              ✓ {verifyMsg}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-mono text-center">
              {error}
            </div>
          )}

          {/* Login Form */}
          {tab === "login" && (
            <form onSubmit={handleLogin} className="space-y-3">
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/25" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-navy/10 rounded-xl pl-10 pr-4 py-3 text-sm text-navy placeholder-navy/25 focus:outline-none focus:border-gold/50 transition-all"
                />
              </div>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/25" />
                <input
                  type={showPw ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white border border-navy/10 rounded-xl pl-10 pr-10 py-3 text-sm text-navy placeholder-navy/25 focus:outline-none focus:border-gold/50 transition-all"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/25 hover:text-navy/60">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold hover:bg-gold/90 text-navy font-black py-3 rounded-xl text-sm transition-all disabled:opacity-50 mt-1"
              >
                {loading ? "Signing in..." : "Sign In & Comment"}
              </button>
            </form>
          )}

          {/* Register Form */}
          {tab === "register" && (
            <form onSubmit={handleRegister} className="space-y-3">
              <div className="relative">
                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/25" />
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full bg-white border border-navy/10 rounded-xl pl-10 pr-4 py-3 text-sm text-navy placeholder-navy/25 focus:outline-none focus:border-gold/50 transition-all"
                />
              </div>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/25" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-navy/10 rounded-xl pl-10 pr-4 py-3 text-sm text-navy placeholder-navy/25 focus:outline-none focus:border-gold/50 transition-all"
                />
              </div>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/25" />
                <input
                  type={showPw ? "text" : "password"}
                  placeholder="Password (min 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full bg-white border border-navy/10 rounded-xl pl-10 pr-10 py-3 text-sm text-navy placeholder-navy/25 focus:outline-none focus:border-gold/50 transition-all"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/25 hover:text-navy/60">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold hover:bg-gold/90 text-navy font-black py-3 rounded-xl text-sm transition-all disabled:opacity-50 mt-1"
              >
                {loading ? "Creating account..." : "Create Account & Comment"}
              </button>
            </form>
          )}

          <p className="text-center text-navy/25 text-[10px] font-mono mt-4">
            Your email is never shared or sold.
          </p>
        </div>
      </div>
    </div>
  );
}