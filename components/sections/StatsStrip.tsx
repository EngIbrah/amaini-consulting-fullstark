"use client";

const stats = [
  { value: "120+", label: "Business Owners Supported" },
  { value: "10+", label: "Years Experience with Tanzanian SMEs" },
  { value: "500M+", label: "TZS Revenue", suffix: "Client Growth" },
  { value: "90%", label: "Clients Improved Performance" },
  { value: "10+", label: "Industries Served Across Tanzania" },
];

export function StatsStrip() {
  return (
    <section className="relative z-20 bg-[#C9973A] overflow-hidden">
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 items-center">
          {stats.map((s, index) => (
            <div 
              key={index} 
              className="group relative text-center lg:text-left lg:pl-8 lg:border-l border-navy/10 last:border-none animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col">
                <span className="font-mono text-4xl md:text-5xl font-bold text-navy tracking-tighter transition-transform group-hover:-translate-y-1 duration-300">
                  {s.value}
                </span>
                <div className="mt-2">
                  <p className="font-body text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-navy/80 leading-tight">
                    {s.label}
                  </p>
                  {s.suffix && (
                    <p className="font-mono text-[9px] uppercase tracking-widest text-navy/50 mt-0.5">
                      {s.suffix}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Decorative accent for desktop */}
              <div className="hidden lg:block absolute top-0 left-0 w-1 h-0 bg-navy group-hover:h-full transition-all duration-500 opacity-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}