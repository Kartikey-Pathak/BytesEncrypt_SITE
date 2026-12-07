"use client";

import Navbar from "./Navbar";
import Hero from "./Hero";
import DivisionsShowcase from "./DivisionsShowcase";
import ApproachSection from "./ApproachSection";
import AboutSection from "./AboutSection";
import StatsBand from "./StatsBand";
import SpotlightCarousel from "./SpotlightCarousel";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function BytesEncryptSite() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C44]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DivisionsShowcase />
        <ApproachSection />
        <AboutSection />
        <StatsBand />
        <SpotlightCarousel />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
