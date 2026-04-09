import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amani Consulting | Business Growth Coach Tanzania",
    template: "%s | Amani Consulting",
  },
  description: "Transform your business with proven coaching strategies. Specialized lead generation and growth systems for Tanzanian entrepreneurs and SMEs.",
  keywords: ["business coach Tanzania", "startup coach Dar es Salaam", "SME growth Tanzania", "business consulting East Africa"],
  authors: [{ name: "Amani Consulting" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Amani Consulting | Business Growth Coach Tanzania",
    description: "Scale your business with the '7-Step Business Growth Blueprint'.",
    url: "https://amaniconsulting.co.tz",
    siteName: "Amani Consulting",
    locale: "en_TZ",
    type: "website",
  },
};

// ← viewport is now its own export, separate from metadata
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${cormorant.variable}
          ${jakarta.variable}
          ${dmMono.variable}
          font-body bg-cream text-navy antialiased
        `}
      >
        <main className="min-h-screen flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}