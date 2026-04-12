"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Diamond, User } from "lucide-react";
import { supabase } from "@/lib/supabase";
import AuthModal from "@/components/blog/AuthModal";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/results", label: "Results" },
  { href: "/store", label: "Store" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const pathname = usePathname();

  // Load initial session (IMPORTANT FIX)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });
  }, []);

  // Auth listener (FIXED CLEANUP)
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  // Scroll detection
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Prevent scroll when menu open (FIXED RESTORE)
  useEffect(() => {
    const original = document.body.style.overflow;

    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = original || "unset";

    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  // Close menu on route change (IMPORTANT UX FIX)
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const getInitial = () => {
    const name =
      user?.user_metadata?.full_name ||
      user?.email ||
      "U";

    return name?.trim()?.charAt(0)?.toUpperCase() || "U";
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled || open
            ? "bg-[#020617] py-3 shadow-xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 relative z-[70]">
            <Diamond size={22} className="text-gold" fill="#C9973A" />
            <div className="flex flex-col leading-none text-white">
              <span className="font-display text-2xl font-bold">Amani</span>
              <span className="font-mono text-[10px] text-gold uppercase tracking-[0.2em]">
                Consulting
              </span>
            </div>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  pathname === l.href ? "text-gold" : "text-white/80"
                }`}
              >
                {l.label}
              </Link>
            ))}

            <div className="flex items-center gap-5 border-l border-white/10 pl-6">
              {user ? (
                <div className="w-9 h-9 rounded-sm bg-gold flex items-center justify-center text-navy font-bold">
                  {getInitial()}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="text-white/70 hover:text-white flex items-center gap-2 text-xs uppercase tracking-widest font-bold"
                >
                  <User size={18} />
                  Sign In
                </button>
              )}

              <Link
                href="/book"
                className="bg-gold text-navy font-bold text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-white transition-colors"
              >
                Book Call
              </Link>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white relative z-[70] p-2"
            aria-label="Toggle Menu"
          >
            {open ? <X size={28} className="text-gold" /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`fixed inset-0 bg-[#020617] md:hidden transition-all duration-500 z-[60] ${
            open
              ? "opacity-100"
              : "opacity-0 pointer-events-none translate-y-4"
          }`}
        >
          <div className="flex flex-col h-full items-center justify-center gap-6 text-white px-6">
            <p className="font-mono text-[10px] text-gold uppercase tracking-[0.4em] mb-4 opacity-50">
              Menu
            </p>

            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-4xl font-display font-bold hover:text-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}

            <div className="w-12 h-px bg-white/10 my-4" />

            {!user ? (
              <button
                onClick={() => {
                  setOpen(false);
                  setShowAuthModal(true);
                }}
                className="text-gold font-mono uppercase tracking-widest text-sm border border-gold/30 px-6 py-3"
              >
                Member Login
              </button>
            ) : (
              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="text-gold font-mono uppercase tracking-widest text-sm"
              >
                Account Dashboard
              </Link>
            )}

            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-4 bg-gold text-navy font-bold text-sm uppercase tracking-widest px-10 py-4"
            >
              Book Strategy Call
            </Link>
          </div>
        </div>
      </nav>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => setShowAuthModal(false)}
        />
      )}
    </>
  );
}