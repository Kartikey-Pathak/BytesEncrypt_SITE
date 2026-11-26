"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import ContrastBand from "./ContrastBand";
import ServiceShowcase from "./ServiceShowcase";
import Methodology from "./Methodology";
import TrainingSection from "./TrainingSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function BytesEncryptSite() {
  const [activePillar, setActivePillar] = useState("cybersecurity");
  const [preselectedService, setPreselectedService] = useState("");

  const handleSelectPillar = (pillarId) => {
    setActivePillar(pillarId);
  };

  const handleDiscussService = (serviceTitle) => {
    setPreselectedService(serviceTitle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0D12]">
      <Navbar onSelectPillar={handleSelectPillar} />
      <main className="flex-1">
        <Hero />
        <ContrastBand />
        <ServiceShowcase
          activePillar={activePillar}
          setActivePillar={setActivePillar}
          onDiscussService={handleDiscussService}
        />
        <Methodology />
        <TrainingSection onDiscussService={handleDiscussService} />
        <ContactSection preselectedService={preselectedService} />
      </main>
      <Footer />
    </div>
  );
}
