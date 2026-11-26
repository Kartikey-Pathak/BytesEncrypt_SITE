"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, SparklesIcon } from "@hugeicons/core-free-icons";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { NoiseBackground } from "@/components/ui/noise-background";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { HeroBottomCurve } from "./SectionCurve";

const MARQUEE_IMAGES = [
  "/marquee/pentest.svg",
  "/marquee/redteam.svg",
  "/marquee/ai-pentest.svg",
  "/marquee/cloud-sec.svg",
  "/marquee/code-review.svg",
  "/marquee/iso-27001.svg",
  "/marquee/live-attack-demo.svg",
  "/marquee/secure-web-mobile.svg",
  "/marquee/api-backend.svg",
  "/marquee/devsecops-cicd.svg",
  "/marquee/forensics-lab.svg",
  "/marquee/vuln-radar.svg",
  "/marquee/ai-pentest.svg",
  "/marquee/pentest.svg",
  "/marquee/cloud-sec.svg",
  "/marquee/redteam.svg",
  "/marquee/devsecops-cicd.svg",
  "/marquee/code-review.svg",
  "/marquee/forensics-lab.svg",
  "/marquee/iso-27001.svg",
  "/marquee/api-backend.svg",
  "/marquee/vuln-radar.svg",
  "/marquee/secure-web-mobile.svg",
  "/marquee/live-attack-demo.svg",
  "/marquee/cloud-sec.svg",
  "/marquee/pentest.svg",
  "/marquee/forensics-lab.svg",
  "/marquee/ai-pentest.svg",
  "/marquee/code-review.svg",
  "/marquee/redteam.svg",
  "/marquee/api-backend.svg",
  "/marquee/devsecops-cicd.svg",
  "/marquee/iso-27001.svg",
  "/marquee/vuln-radar.svg",
  "/marquee/live-attack-demo.svg",
  "/marquee/secure-web-mobile.svg",
  "/marquee/pentest.svg",
  "/marquee/cloud-sec.svg",
  "/marquee/ai-pentest.svg",
  "/marquee/forensics-lab.svg",
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#EEF0FA] pt-28 sm:pt-36 lg:pt-40"
    >
      {/* 3D Marquee cybersecurity showcase as interactive Hero background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <ThreeDMarquee
          images={MARQUEE_IMAGES}
          className="h-full w-full rounded-none opacity-85"
        />
      </div>

      {/* Soft radial center veil so centered text is effortless to read while outer 3D cards shine */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_62%_at_50%_46%,rgba(247,248,254,0.96)_0%,rgba(244,246,253,0.84)_55%,rgba(238,240,250,0.28)_100%)]"
        aria-hidden="true"
      />

      {/* Main centered hero typography block (empty areas pass hover through to marquee) */}
      <div className="pointer-events-none relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 lg:pb-32">
        <div className="pointer-events-auto mx-auto max-w-3xl text-center flex flex-col items-center">
          <p className="hero-reveal opacity-0 inline-flex items-center justify-center gap-2 text-xs sm:text-[13px] font-medium text-indigo-600 mb-5">
            <HugeiconsIcon icon={SparklesIcon} size={15} strokeWidth={1.8} />
            <span>Offensive security &amp; engineering</span>
          </p>

          <h1 className="hero-reveal opacity-0 text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0B0D12]">
            Test your systems.
            <br />
            Build them to hold.
          </h1>

          <p className="hero-reveal opacity-0 mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            <ContainerTextFlip
              words={[
                "Penetration testing",
                "Security-first software",
                "Live-lab training",
              ]}
              typingSpeed={60}
              deletingSpeed={30}
              pauseDuration={2000}
              textClassName="font-medium text-slate-900"
            />{" "}
            <span>by BytesEncrypt.</span>
          </p>

          <div className="hero-reveal opacity-0 mt-8 flex flex-wrap items-center justify-center gap-3">
            <NoiseBackground
              containerClassName="w-fit p-1.5 rounded-full"
              gradientColors={[
                "rgb(255, 100, 150)",
                "rgb(100, 150, 255)",
                "rgb(255, 200, 100)",
              ]}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 h-full w-full cursor-pointer rounded-full bg-black px-5 py-3 text-sm font-medium text-white  transition-all duration-100 active:scale-98"
              >
                <span>Book a discovery call</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.8}
                />
              </a>
            </NoiseBackground>
            <div className="relative rounded-full">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
              />
              <a
                href="#services"
                className="relative z-10 inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium bg-white/90 backdrop-blur-md text-slate-900 border border-slate-200/80 hover:bg-white transition-colors duration-200 shadow-xs"
              >
                <span>Explore services</span>
              </a>
            </div>
          </div>

          <p className="hero-reveal opacity-0 mt-5 text-xs text-slate-500">
            Clear rules of engagement · Replayable proof · Practical fixes
          </p>
        </div>
      </div>

      {/* Signature curved step edge transitioning cleanly to white */}
      <div className="relative z-10">
        <HeroBottomCurve />
      </div>
    </section>
  );
}
