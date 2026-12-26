
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import GlobalThreatMapCard from "./GlobalThreatMapCard";
import { CYBER_CARD_THEMES } from "@/components/services/cyber-security/cyberCardThemes";

const STACK_MARKS = [
  { label: "PENETRATION TESTING", theme: "indigo" },
  { label: "SOFTWARE DEVELOPMENT", theme: "sky" },
  { label: "AI SECURITY", theme: "lilac" },
  { label: "CLOUD & DEVSECOPS", theme: "mint" },
  { label: "CYBER TRAINING", theme: "peach" },
];

export default function Hero() {
  const router = useRouter();

  const [heroEmail, setHeroEmail] = useState("");

  const sectionRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Lightweight entrance animation
      if (terminalRef.current) {
        gsap.from(terminalRef.current, {
          y: 12,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleHeroEmailSubmit = (e) => {
    e.preventDefault();

    const trimmedEmail = heroEmail.trim();
    const query = trimmedEmail
      ? `/?email=${encodeURIComponent(trimmedEmail)}#contact`
      : "/#contact";

    if (trimmedEmail) {
      window.dispatchEvent(
        new CustomEvent("bytesencrypt:prefill-email", {
          detail: trimmedEmail,
        })
      );
    }

    router.push(query, { scroll: false });

    const contactEl = document.getElementById("contact");
    if (contactEl) {
      requestAnimationFrame(() => {
        if (window.__lenis) {
          window.__lenis.start();
          window.__lenis.scrollTo(contactEl, { offset: -80 });
        } else {
          contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white pt-4 sm:pt-6 pb-8 sm:pb-10"
    >
      {/* Ambient Background Glows (radial gradients avoid heavy blur filter layers) */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(230,247,255,0.85) 0%, rgba(230,247,255,0) 70%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(236,235,255,0.75) 0%, rgba(236,235,255,0) 70%)",
        }}
      />

      {/* Decorative Elements */}

      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-14 left-12 h-2 w-2 rounded-full bg-amber-400"
      />

      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-44 left-6 h-1.5 w-1.5 rounded-full bg-rose-400"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-stretch">

          {/* Left Hero Content */}

          <div className="lg:col-span-5">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.04em] text-[#081C44] leading-[1.08]">
              Think Ahead.
              <br />
              Stay Secure.
              <br />
              <span className="text-[#0B4FF0]">
                Build Without Limits.
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base font-medium text-[#081C44]/85 leading-[1.75] max-w-lg">
              AI-driven cybersecurity experts who outthink attackers,
              anticipate threats, and neutralize risks before they
              strike.
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#5D687D] leading-[1.8] max-w-lg">
              We help organizations uncover hidden risks, strengthen
              their security posture, and protect what drives their
              business through intelligent cybersecurity solutions.
            </p>

            {/* Email CTA */}

            <form
              onSubmit={handleHeroEmailSubmit}
              className="mt-8 flex items-center max-w-md rounded-full bg-white border border-slate-100 shadow-[0_18px_45px_-12px_rgba(8,28,68,0.14)] p-1.5 pl-6"
            >
              <input
                type="email"
                value={heroEmail}
                onChange={(e) => setHeroEmail(e.target.value)}
                placeholder="Enter your work email"
                aria-label="Work email address"
                className="flex-1 min-w-0 bg-transparent text-sm text-[#081C44] placeholder:text-slate-400 focus:outline-none"
              />

              <button
                type="submit"
                aria-label="Continue with email"
                className="h-11 w-11 rounded-full bg-[#0B4FF0] hover:bg-[#083EC2] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-[0_8px_20px_-6px_rgba(11,79,240,0.6)]"
              >
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={17}
                  strokeWidth={2}
                />
              </button>
            </form>
          </div>

          {/* Right Visual: Global Cyber Threat Intelligence Map */}

          <div ref={terminalRef} className="lg:col-span-7 relative flex">
            <GlobalThreatMapCard />
          </div>
        </div>

        {/* Expertise Coverage Bar */}

        <div className="mt-10 sm:mt-12 pt-6 border-t border-slate-100 text-center">
          {/* <p className="text-xs text-[#5D687D] font-medium mb-6">
            From identifying vulnerabilities to building secure
            technology and developing real-world security skills.
          </p> */}

          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-3">
            {STACK_MARKS.map(({ label, theme }) => {
              const palette =
                CYBER_CARD_THEMES[theme] || CYBER_CARD_THEMES.indigo;
              return (
                <span
                  key={label}
                  className={`font-display text-xs sm:text-sm font-extrabold tracking-[0.12em] rounded-full border px-4 py-1.5 shadow-[0_8px_22px_-10px_rgba(15,23,42,0.18)] transition-all duration-300 select-none ${palette.cardClass} ${palette.categoryClass}`}
                >
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
