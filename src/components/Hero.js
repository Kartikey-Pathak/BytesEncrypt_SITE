
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import { Activity02Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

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

  const divisionsCardRef = useRef(null);
  const pillarsCardRef = useRef(null);
  const arrowRef = useRef(null);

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

      // Existing floating animations
      if (divisionsCardRef.current) {
        gsap.to(divisionsCardRef.current, {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (pillarsCardRef.current) {
        gsap.to(pillarsCardRef.current, {
          y: 8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (arrowRef.current) {
        gsap.to(arrowRef.current, {
          y: -6,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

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

    const query = heroEmail.trim()
      ? `/?email=${encodeURIComponent(
        heroEmail.trim()
      )}#contact`
      : "/#contact";

    router.push(query);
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
          src="/hero-growth.jpg"
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/approach-cyber.svg";
          }}
          className="h-full w-full object-cover object-center select-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white/45 lg:hidden"
        />

        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.92) 22%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0) 68%)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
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

          {/* Right Visual Section */}

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] min-h-[340px] sm:min-h-[420px] py-6">
              {/* Top Right Floating Card */}

              <div
                ref={divisionsCardRef}
                className="absolute top-14 -right-1 sm:-right-4 rounded-xl bg-white px-4 py-3 shadow-[0_18px_40px_-10px_rgba(8,28,68,0.18)] border border-slate-100 z-20 will-change-transform"
              >
                <p className="text-[11px] font-semibold text-[#081C44] text-center mb-2">
                  Our Expertise
                </p>

                <div className="flex items-center gap-1.5">
                  <span className="h-7 w-7 rounded-full bg-[#081C44] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    CS
                  </span>

                  <span className="h-7 w-7 -ml-2 rounded-full bg-sky-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    SD
                  </span>

                  <span className="h-7 w-7 -ml-2 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    TR
                  </span>

                  <span className="h-7 px-2.5 -ml-1 rounded-full bg-[#0B4FF0] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
                    03
                  </span>
                </div>
              </div>

              {/* Decorative Arrow */}

              <svg
                ref={arrowRef}
                aria-hidden="true"
                viewBox="0 0 80 56"
                className="hidden sm:block absolute left-2 top-32 w-16 h-12 text-cyan-400 z-20 will-change-transform"
                fill="none"
              >
                <path
                  d="M4 6 C14 2, 16 14, 10 22 C4 30, 18 34, 24 24 C30 14, 22 46, 54 44"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                <path
                  d="M47 38 L56 44 L48 50"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Bottom Left Floating Card */}

              <div
                ref={pillarsCardRef}
                className="absolute bottom-10 left-0 sm:left-2 rounded-xl bg-white px-4 py-3 shadow-[0_18px_40px_-10px_rgba(8,28,68,0.18)] border border-slate-100 flex items-center gap-3 z-20 will-change-transform"
              >
                <span className="h-10 w-10 rounded-lg bg-purple-100 text-purple-700 font-display text-sm font-bold flex items-center justify-center shrink-0">
                  03
                </span>

                <div>
                  <p className="text-xs font-bold text-[#081C44]">
                    Security-First Approach
                  </p>

                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-16 rounded-full bg-slate-200 overflow-hidden block">
                      <span className="block h-full w-4/5 rounded-full bg-purple-500" />
                    </span>

                    <HugeiconsIcon
                      icon={Activity02Icon}
                      size={13}
                      strokeWidth={2}
                      className="text-[#0B4FF0]"
                    />
                  </div>
                </div>
              </div>
            </div>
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
