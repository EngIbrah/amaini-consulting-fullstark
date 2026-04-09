import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import HeroSection from "@/components/sections/HeroSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import LeadMagnet from "@/components/sections/LeadMagnet";
import StoreSectionPreview from "@/components/sections/StoreSectionPreview";
import BlogPreview from "@/components/sections/BlogPreview";
import BookingSection from "@/components/sections/BookingSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsStrip />
        <AboutSection />
        <ServicesSection />
        <ResultsSection />
        <LeadMagnet />
        <TestimonialsSection />
        <StoreSectionPreview />
        <BlogPreview />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
