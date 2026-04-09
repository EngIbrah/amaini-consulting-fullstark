"use client";
import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  // Use the env variable, fallback to your default if it's missing
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "255748412022";
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  const message = encodeURIComponent("Hello Amani Consulting, I'm visiting your website and I'd like to learn more about your coaching services.");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip/Greeting Bubble */}
      <div className={`
        bg-white text-navy text-sm font-medium px-4 py-2 rounded-2xl shadow-xl 
        border border-navy/5 transition-all duration-500 transform
        ${showNotification ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}
      `}>
        Habari! How can we help?
        <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-navy/5 rotate-45" />
      </div>

      <a
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-2xl shadow-green-600/40 transition-all duration-300 hover:scale-110 active:scale-95 group"
        title="Chat on WhatsApp"
        onClick={() => setShowNotification(false)}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:hidden" />
        
        <MessageCircle size={28} fill="currentColor" strokeWidth={1.5} />

        {showNotification && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] items-center justify-center font-bold">1</span>
          </span>
        )}

        <span className="absolute right-16 bg-navy text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 pointer-events-none shadow-lg">
          Chat Now
        </span>
      </a>
    </div>
  );
}
