import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Navy: Authority & Trust
        navy: {
          DEFAULT: "#0D1B2A",
          light: "#1A2D42",
          dark: "#070E17",
          muted: "rgba(13, 27, 42, 0.7)",
        },
        // Gold: Success & Premium Quality
        gold: {
          DEFAULT: "#C9973A",
          light: "#E5B96F", // Matches our CSS variable for gradients
          dark: "#9B6E20",
          soft: "rgba(201, 151, 58, 0.1)", // Perfect for admin link backgrounds
        },
        // Background & UI Accents
        cream: {
          DEFAULT: "#F8F5F0",
          dark: "#EFEBE3",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569", // Better contrast for body text on cream
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-in": "slideIn 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "count-up": "countUp 2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        // Note: count-up usually requires a JS library or custom hook, 
        // but having the name here is good for consistency.
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(90deg, #C9973A 0%, #E5B96F 50%, #C9973A 100%)",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // Highly recommended for your Blog/Prose section
  ],
};

export default config;