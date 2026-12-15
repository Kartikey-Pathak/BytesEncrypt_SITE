"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import { Bug01Icon, SourceCodeIcon } from "@hugeicons/core-free-icons";
import { useHoverResetOnNavigate } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const WHY_CARDS = [
  {
    id: "attack-proof",
    icon: Bug01Icon,
    title: "Attack-Chain Proof",
    description:
      "Every penetration test delivers replayable exploit proof, business-impact context, developer PR fixes, and one free retest.",
  },
  {
    id: "built-and-trained",
    icon: SourceCodeIcon,
    title: "Built & Taught Live",
    description:
      "Software starts with a threat model before sprint one, reinforced by live-lab training and inbox attack demonstrations.",
  },
];

export default function ApproachSection() {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);
  const bgRefs = useRef([]);
  const statsRowRef = useRef(null);
  const clientsCountRef = useRef(null);
  const projectsCountRef = useRef(null);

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

      // Existing animated counters
      if (statsRowRef.current) {
        const counters = { clients: 0, projects: 0 };

        gsap.to(counters, {
          clients: 98,
          projects: 6795,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRowRef.current,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            if (clientsCountRef.current) {
              clientsCountRef.current.textContent = `${Math.round(
                counters.clients
              )}%`;
            }
            if (projectsCountRef.current) {
              projectsCountRef.current.textContent = `${Math.round(
                counters.projects
              ).toLocaleString("en-US")}+`;
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useHoverResetOnNavigate(() => {
    bgRefs.current.forEach((bg) => {
      if (!bg) return;
      gsap.killTweensOf(bg);
      gsap.set(bg, { height: 0 });
    });
  });

  const handleCardEnter = (index) => {
    const bg = bgRefs.current[index];
    if (!bg) return;

    gsap.killTweensOf(bg);
    gsap.to(bg, {
      height: "100%",
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleCardLeave = (index) => {
    const bg = bgRefs.current[index];
    if (!bg) return;

    gsap.killTweensOf(bg);
    gsap.to(bg, {
      height: 0,
      duration: 0.4,
      ease: "power3.inOut",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative bg-white py-20 mt-10 sm:py-28 overflow-hidden scroll-mt-20"
    >
      {/* Full-bleed background office image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/why choose us.png"
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/approach-cyber.svg";
          }}
          className="h-full w-full object-cover object-left lg:object-center brightness-110 contrast-[1.04] saturate-105 select-none"
        />
      </div>

      {/* Smooth mobile + left-to-right desktop white fade behind text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/60 via-white/82 to-white/95 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 32%, rgba(255,255,255,0.85) 48%, rgba(255,255,255,0.98) 58%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Open visual space on desktop so the left office background stays visible */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

          {/* Right Side: Why Choose Us Layout + Docx Copy + 2 Hover Cards + Counters */}
          <div ref={textContentRef} className="lg:col-span-6">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-md bg-[#EBF2FF] text-[#0B4FF0] text-[11px] font-bold uppercase tracking-[0.14em] mb-4">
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

            {/* Two Side-by-Side Feature Cards with GSAP Bottom-to-Top Fill */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CARDS.map((card, index) => (
                <div
                  key={card.id}
                  onMouseEnter={() => handleCardEnter(index)}
                  onMouseLeave={() => handleCardLeave(index)}
                  className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:shadow-[0_20px_45px_-12px_rgba(11,79,240,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    ref={(el) => {
                      bgRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="absolute left-0 bottom-0 w-full h-0 bg-gradient-to-br from-[#1261FF] to-[#0038C8] rounded-xl z-0 pointer-events-none"
                  />

                  <div className="relative z-10">
                    <div className="h-11 w-11 rounded-lg bg-[#F0F5FF] text-[#0B4FF0] group-hover:bg-white/15 group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
                      <HugeiconsIcon
                        icon={card.icon}
                        size={22}
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                      {card.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-[13px] text-[#5D687D] group-hover:text-blue-100 leading-relaxed transition-colors duration-300">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Animated Metrics Row */}
            <div
              ref={statsRowRef}
              className="mt-8 pt-7 border-t border-slate-100 grid grid-cols-2 gap-6 sm:gap-10"
            >
              <div>
                <p
                  ref={clientsCountRef}
                  className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081C44]"
                >
                  98%
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#5D687D]">
                  Successful Clients
                </p>
              </div>

              <div>
                <p
                  ref={projectsCountRef}
                  className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081C44]"
                >
                  6,795+
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#5D687D]">
                  Completed Projects
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}