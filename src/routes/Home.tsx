import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EntreesSection from "@/components/EntreesSection";
import CombosSection from "@/components/CombosSection";
import AppetizersSection from "@/components/AppetizersSection";
import DrinksSection from "@/components/DrinksSection";
import Footer from "@/components/Footer";
import CallNotice from "@/components/CallNotice";

export default function Home() {
  const [callOpen, setCallOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      <div onClickCapture={(e) => {
        const target = e.target as HTMLElement;
        const link = target.closest("a[href^='tel:']");
        if (link) {
          e.preventDefault();
          setCallOpen(true);
        }
      }}>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <EntreesSection />
        <CombosSection />
        <AppetizersSection />
        <DrinksSection />
        <Footer />
      </div>

      <CallNotice open={callOpen} onOpenChange={setCallOpen} />
    </div>
  );
}