"use client";
import Link from "next/link";
import { 
  Diamond, Phone, Mail, MapPin, 
  Linkedin, Instagram, Twitter, ArrowRight, Heart 
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070e17] text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-20 pb-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Mission - ALWAYS VISIBLE */}
          <div className="space-y-6">
            <Link href="/" className="group flex items-center gap-2 outline-none">
              <Diamond 
                size={22} 
                className="text-gold transition-transform duration-500 group-hover:rotate-90" 
                fill="#C9973A" 
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold tracking-tight">Amani</span>
                <span className="font-mono text-[10px] text-gold uppercase tracking-[0.2em] mt-1">Consulting</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Empowering Tanzanian SMEs and entrepreneurs with world-class coaching frameworks to scale operations and lead with confidence.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Twitter, href: "#", label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a 
                  key={label} 
                  href={href} 
                  className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center text-white/40 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300" 
                  aria-label={label}
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation - HIDDEN ON MOBILE */}
          <div className="hidden md:block">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/80 font-bold mb-8">Navigate</h4>
            <ul className="space-y-4">
              {[
                ["About Us", "/about"], 
                ["Coaching Services", "/services"], 
                ["Client Success", "/results"], 
                ["Resource Store", "/store"], 
                ["Insights Blog", "/blog"]
              ].map(([label, href]) => (
                <li key={href}>
                  <Link 
                    href={href} 
                    className="group flex items-center gap-2 text-white/50 hover:text-gold text-sm transition-all"
                  >
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise Areas - HIDDEN ON MOBILE */}
          <div className="hidden md:block">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/80 font-bold mb-8">Expertise</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="hover:text-white transition-colors cursor-default">Strategic Business Planning</li>
              <li className="hover:text-white transition-colors cursor-default">Leadership & Management</li>
              <li className="hover:text-white transition-colors cursor-default">Financial Optimization</li>
              <li className="hover:text-white transition-colors cursor-default">Sales Systems for SMEs</li>
              <li className="hover:text-white transition-colors cursor-default">Digital Transformation</li>
            </ul>
          </div>

          {/* Localized Contact - HIDDEN ON MOBILE */}
          <div className="hidden md:block">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/80 font-bold mb-8">Connect</h4>
            <ul className="space-y-5">
              {[
                { icon: Phone, text: "+255 712 345 678", sub: "WhatsApp Available" },
                { icon: Mail, text: "hello@amaniconsulting.co.tz", sub: "Replies in 24h" },
                { icon: MapPin, text: "Dar es Salaam, TZ", sub: "East Africa HQ" },
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-sm bg-white/5 flex items-center justify-center flex-shrink-0">
                    <item.icon size={14} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">{item.text}</p>
                    <p className="text-white/30 text-[11px] uppercase tracking-wider mt-0.5">{item.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal & Attribution - Simplified for Mobile */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <p className="text-white/20 text-[10px] font-mono tracking-widest text-center md:text-left">
              © {currentYear} AMANI CONSULTING LIMITED.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="text-white/20 hover:text-gold text-[10px] font-mono tracking-widest transition-colors">PRIVACY</Link>
              <Link href="/terms" className="text-white/20 hover:text-gold text-[10px] font-mono tracking-widest transition-colors">TERMS</Link>
            </div>
          </div>
          
          <p className="text-white/20 text-[10px] font-mono flex items-center gap-1.5 tracking-widest uppercase">
            Crafted for the 255 <Heart size={10} className="text-gold" fill="#C9973A" />
          </p>
        </div>
      </div>
    </footer>
  );
}