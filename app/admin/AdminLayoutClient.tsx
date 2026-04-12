"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard, Calendar, Mail, Users,
  BookOpen, Star, BarChart3, Settings, ShoppingBag,
  Package, LogOut, ExternalLink, Shield
} from "lucide-react";

const NAV_GROUPS = [
  {
    group: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/results", label: "Case Studies", icon: BarChart3 },
    ]
  },
  {
    group: "Communications",
    items: [
      { href: "/admin/bookings", label: "Bookings", icon: Calendar },
      { href: "/admin/messages", label: "Messages", icon: Mail },
      { href: "/admin/leads", label: "Leads", icon: Users },
    ]
  },
  {
    group: "Commerce",
    items: [
      { href: "/admin/products", label: "Products", icon: ShoppingBag },
      { href: "/admin/orders", label: "Orders", icon: Package },
    ]
  },
  {
    group: "Content",
    items: [
      { href: "/admin/blog", label: "Blog", icon: BookOpen },
      { href: "/admin/testimonials", label: "Testimonials", icon: Star },
    ]
  }
];

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const isLoginPage = pathname === "/admin/login";

  async function handleSignOut() {
    await supabase.auth.signOut();
    window.location.href = "/admin/login";
  }

  return (
    <div className="min-h-screen bg-[#020617] flex font-sans selection:bg-gold/30">
      {!isLoginPage && (
        <aside className="w-60 bg-[#080d1a] border-r border-white/[0.04] flex flex-col fixed top-0 left-0 bottom-0 z-50">

          {/* Logo */}
          <div className="px-6 py-7 border-b border-white/[0.04]">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:border-gold/40 transition-all duration-300">
                <Shield size={15} className="text-gold" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-white font-bold text-[11px] uppercase tracking-[0.22em] leading-none">Amani Elite</p>
                <p className="text-gold/40 text-[9px] font-mono uppercase tracking-[0.18em] mt-1">Command HQ</p>
              </div>
            </Link>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-5 space-y-6 overflow-y-auto">
            {NAV_GROUPS.map((group) => (
              <div key={group.group}>
                <p className="px-3 text-[9px] font-mono font-bold text-white/20 uppercase tracking-[0.35em] mb-2">
                  {group.group}
                </p>
                <div className="space-y-0.5">
                  {group.items.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href;
                    return (
                      <Link
                        key={href}
                        href={href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 group ${
                          isActive
                            ? "bg-gold/10 text-gold border border-gold/20"
                            : "text-white/80 hover:text-white/80 hover:bg-white/[0.03] border border-transparent"
                        }`}
                      >
                        <Icon
                          size={15}
                          strokeWidth={isActive ? 2.5 : 1.8}
                          className={isActive ? "text-gold" : "text-white/25 group-hover:text-white/60 transition-colors"}
                        />
                        <span className="tracking-wide">{label}</span>
                        {isActive && (
                          <span className="ml-auto w-1 h-1 rounded-full bg-gold" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="px-3 py-4 border-t border-white/[0.04] space-y-0.5">
            <Link
              href="/admin/settings"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[12px] font-medium transition-all border ${
                pathname === "/admin/settings"
                  ? "bg-white/5 text-white border-white/10"
                  : "text-white/25 hover:text-white/60 hover:bg-white/[0.03] border-transparent"
              }`}
            >
              <Settings size={14} strokeWidth={1.8} />
              Settings
            </Link>

            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[12px] font-medium text-white/20 hover:text-white/50 hover:bg-white/[0.03] transition-all border border-transparent"
            >
              <ExternalLink size={14} strokeWidth={1.8} />
              Live Portal
            </Link>

            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-[12px] font-medium text-red-500/40 hover:text-red-400 hover:bg-red-500/5 transition-all border border-transparent hover:border-red-500/10 mt-2"
            >
              <LogOut size={14} strokeWidth={1.8} />
              Sign Out
            </button>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${isLoginPage ? "ml-0" : "ml-60"} min-h-screen bg-[#020617] relative`}>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/[0.015] blur-[100px] rounded-full -z-10 pointer-events-none" />
        <div className={isLoginPage ? "w-full" : "p-8 md:p-10"}>
          {children}
        </div>
      </main>
    </div>
  );
}