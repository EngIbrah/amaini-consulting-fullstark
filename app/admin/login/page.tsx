"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Diamond, Lock, Mail, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) router.push("/admin");
    };
    checkUser();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }
      if (data?.user) {
        window.location.href = "/admin";
      }
    } catch {
      setError("Connection failed. Check your internet.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 mb-4 shadow-2xl">
            <Diamond size={24} className="text-gold" fill="#C9973A" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white tracking-tight">Command HQ</h1>
          <p className="text-white/40 text-xs mt-2 font-mono uppercase tracking-widest">Amani Elite Consulting</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-[#0a0f1d] border border-white/5 rounded-3xl p-8 space-y-4 shadow-2xl">
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
            <input
              type="email"
              placeholder="Administrator Email"
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white placeholder-white/20 text-sm focus:outline-none focus:border-gold/50 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
            <input
              type={showPw ? "text" : "password"}
              placeholder="Security Password"
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-11 pr-12 py-4 text-white placeholder-white/20 text-sm focus:outline-none focus:border-gold/50 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold hover:bg-gold-light text-navy font-black py-4 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-gold/20"
          >
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}