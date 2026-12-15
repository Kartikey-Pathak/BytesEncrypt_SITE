
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

const STACK_MARKS = [
  "PENETRATION TESTING",
  "SOFTWARE DEVELOPMENT ",
  "AI SECURITY",
  "CLOUD & DEVSECOPS",
  "CYBER TRAINING",
];

export default function Hero() {
  const router = useRouter();

  const [heroEmail, setHeroEmail] = useState("");

  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Initial text and visual entrance animation
      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .from(textRef.current, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          clearProps: "transform,opacity",
        })
        .from(
          terminalRef.current,
          {
            x: 30,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform,opacity",
          },
          "-=0.5"
        );

      gsap.to(".hero-float-dot", {
        y: -7,
        duration: 2.6,
        stagger: {
          each: 0.35,
          from: "start",
        },
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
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
      className="relative overflow-hidden bg-white pt-1 sm:pt-16 pb-16 sm:pb-20"
    >
      {/* Ambient Background Glows */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 h-80 w-80 rounded-full bg-[#E6F7FF]/80 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[#ECEBFF]/70 blur-3xl"
      />

      {/* Full-size Hero Growth Background with smooth left-side fade */}

      <div
        ref={terminalRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-24 sm:bottom-28 lg:left-auto lg:right-0 lg:w-[68%] z-0 overflow-hidden"
      >
        <img
          src="/Gemini_Generated_Image_x52xgx52xgx52xgx.png"
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/approach-cyber.svg";
          }}
          className="h-full w-full object-cover object-center brightness-110 contrast-[1.04] saturate-105 select-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/60 to-white/20 lg:hidden"
        />

        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.72) 16%, rgba(255,255,255,0.2) 34%, rgba(255,255,255,0) 52%)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"
        />
      </div>

      {/* Floating Decorative Elements */}

      <span
        aria-hidden="true"
        className="hero-float-dot hidden sm:block pointer-events-none absolute top-14 left-12 h-2 w-2 rounded-full bg-amber-400 will-change-transform"
      />

      <span
        aria-hidden="true"
        className="hero-float-dot hidden sm:block pointer-events-none absolute top-44 left-6 h-1.5 w-1.5 rounded-full bg-rose-400 will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Hero Content */}

          <div
            ref={textRef}
            className="lg:col-span-6"
          >
            <h1 className="font-display mt-20 text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] text-[#081C44] leading-[1.08]">
              Secure What Matters.
              <br />
              Build What's
              <br />
              <span className="text-[#0B4FF0]">
                Next.
              </span>
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#5D687D] leading-[1.85] max-w-lg">
              Bytes Encrypt brings offensive security, secure
              software engineering, and hands-on cybersecurity
              training together to help organizations identify
              real risks, build resilient digital products, and
              prepare for evolving threats.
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

          {/* Right Visual Space */}

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] min-h-[340px] sm:min-h-[420px] py-6" />
          </div>
        </div>

        {/* Expertise Coverage Bar */}

        <div className="mt-16 pt-8 border-t border-slate-100 text-center">
          {/* <p className="text-xs text-[#5D687D] font-medium mb-6">
            From identifying vulnerabilities to building secure
            technology and developing real-world security skills.
          </p> */}

          <div className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-14 gap-y-4">
            {STACK_MARKS.map((mark) => (
              <span
                key={mark}
                className="font-display text-xs sm:text-sm font-extrabold tracking-[0.12em] shadow-blue-500 shadow-2xl text-[#0B4FF0] select-none"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
