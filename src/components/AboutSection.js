"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import SafeImage from "@/components/ui/SafeImage";
import { CYBER_CARD_THEMES } from "@/components/services/cyber-security/cyberCardThemes";

gsap.registerPlugin(ScrollTrigger);

const PROGRESS_ITEMS = [
  {
    label: "Offensive Security & Security Consulting",
    badge: "Test & Advise",
    widthClass: "w-[88%]",
    theme: "indigo",
    trackClass: "bg-[#EEECFA]",
  },
  {
    label: "Secure Software Development & DevSecOps",
    badge: "Build & Protect",
    widthClass: "w-[80%]",
    theme: "sky",
    trackClass: "bg-[#E8F2FE]",
  },
  {
    label: "Cybersecurity & Digital Forensics Training",
    badge: "Learn by Doing",
    widthClass: "w-[92%]",
    theme: "peach",
    trackClass: "bg-[#FBEDE0]",
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);
  const progressBarRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (textContentRef.current) {
        gsap.from(textContentRef.current.children, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }

      const bars = progressBarRefs.current.filter(Boolean);
      if (bars.length > 0) {
        gsap.from(bars, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-white pb-20 mt-10 sm:pb-28 pt-6 overflow-hidden scroll-mt-20"
    >
      {/* Full-bleed background office practice image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <SafeImage
          src="/about-practice.jpg"
          fallbackSrc="/approach-cyber.svg"
          alt=""
          sizes="100vw"
          className="object-cover object-right lg:object-center brightness-110 contrast-[1.04] saturate-105 select-none"
        />
      </div>

      {/* Smooth mobile + right-to-left desktop white fade behind static text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/90 via-white/80 to-white/55 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{
          background:
            "linear-gradient(270deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 32%, rgba(255,255,255,0.85) 48%, rgba(255,255,255,0.98) 58%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Narrative + Progress Bars */}
          <div ref={textContentRef} className="lg:col-span-6">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] text-white text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-4">
              Our Approach
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              Security Built Into
              <br />
              Every Step
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              Bytes Encrypt brings offensive security, software development,
              and hands-on training together. From testing applications and
              strengthening cloud environments to building secure digital
              products and developing practical cybersecurity skills, we help
              organizations identify risks and build with confidence.
            </p>

            {/* 3 Colored Progress Bars with Matching Pill Badges */}
            <div className="mt-8 space-y-6">
              {PROGRESS_ITEMS.map((item, index) => {
                const palette =
                  CYBER_CARD_THEMES[item.theme] || CYBER_CARD_THEMES.indigo;
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-xs sm:text-sm font-semibold text-[#081C44]">
                        {item.label}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full bg-gradient-to-r ${palette.hoverGrad} text-white text-[10px] font-bold shrink-0 shadow-xs`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div
                      className={`h-2 w-full rounded-full ${item.trackClass} overflow-hidden`}
                    >
                      <div
                        ref={(el) => {
                          progressBarRefs.current[index] = el;
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${palette.hoverGrad} ${item.widthClass}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/services/cyber-security"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0B4FF0] hover:text-[#083EC2] transition-colors"
              >
                <span>Explore Full Capabilities</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={15}
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>

          {/* Open visual space on desktop so the right practice background stays visible */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}