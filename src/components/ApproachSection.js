"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import { Bug01Icon, SourceCodeIcon } from "@hugeicons/core-free-icons";
import PastelHoverCard from "@/components/services/shared/PastelHoverCard";

gsap.registerPlugin(ScrollTrigger);

const WHY_CARDS = [
  {
    id: "attack-proof",
    theme: "indigo",
    icon: Bug01Icon,
    title: "Attack-Chain Proof",
    description:
      "Every penetration test delivers replayable exploit proof, business-impact context, developer PR fixes, and one free retest.",
  },
  {
    id: "built-and-trained",
    theme: "mint",
    icon: SourceCodeIcon,
    title: "Built & Taught Live",
    description:
      "Software starts with a threat model before sprint one, reinforced by live-lab training and inbox attack demonstrations.",
  },
];

export default function ApproachSection() {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Text entrance animation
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative bg-white py-20 mt-10 sm:py-28 overflow-hidden scroll-mt-20"
    >
      {/* Full-bleed left-aligned Evolution visual blended into white canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex items-center justify-start absolute inset-y-0 left-0 w-[65%] z-0"
      >
        <img
          src="/evolution-timeline.jpg"
          alt=""
          loading="lazy"
          className="w-full h-full object-contain object-left scale-[1.06] origin-left mix-blend-multiply opacity-100 select-none"
        />
      </div>

      {/* Smooth edge-blended desktop white fade behind Why Choose Us text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 36%, rgba(255,255,255,0.88) 49%, rgba(255,255,255,0.98) 58%), linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 8%, rgba(255,255,255,0) 92%, rgba(255,255,255,0.8) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Mobile / Tablet visual */}
          <div className="lg:hidden">
            <img
              src="/evolution-timeline.jpg"
              alt="Evolution of Computers (1940s–2020s) and Evolution of Cyber Attacks (1971–2023+)"
              loading="lazy"
              className="w-full h-auto object-contain mix-blend-multiply opacity-100 select-none"
            />
          </div>

          {/* Open visual space on desktop so the left Evolution visual stays visible */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

          {/* Right Side: Why Choose Us Layout + Docx Copy + 2 Hover Cards */}
          <div ref={textContentRef} className="lg:col-span-6">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] text-white text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-4">
              Why Choose Us
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              We break in like attackers and build systems to hold
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              Automated scanners stop at surface checklists while patient
              attackers chain small flaws together. BytesEncrypt combines human
              penetration testers, threat-modeled software engineers, and
              live-lab instructors so security holds on a normal Tuesday—not
              just audit day.
            </p>

            {/* Two Side-by-Side Feature Cards with Pastel Surfaces & Colored GSAP Hover Fill */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CARDS.map((card, index) => (
                <PastelHoverCard
                  key={card.id}
                  theme={card.theme}
                  index={index}
                  as="div"
                  className="p-5 sm:p-6"
                >
                  {(palette) => (
                    <div>
                      <div
                        className={`h-11 w-11 rounded-lg bg-white border border-[#081C44]/10 ${palette.categoryClass} group-hover:bg-white/20 group-hover:border-white/20 group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300`}
                      >
                        <HugeiconsIcon
                          icon={card.icon}
                          size={22}
                          strokeWidth={1.8}
                        />
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                        {card.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-[13px] text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                        {card.description}
                      </p>
                    </div>
                  )}
                </PastelHoverCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}