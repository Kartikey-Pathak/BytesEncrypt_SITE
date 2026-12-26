"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PastelHoverCard from "@/components/services/shared/PastelHoverCard";

gsap.registerPlugin(ScrollTrigger);

const COVERAGE_STATS = [
  { value: 11, digits: 2, label: "Cyber Security Services", theme: "indigo" },
  {
    value: 6,
    digits: 2,
    label: "Software Development Services",
    theme: "sky",
  },
  { value: 5, digits: 2, label: "Training Programs", theme: "peach" },
  { value: 1, digits: 2, label: "Free Retest Included", theme: "mint" },
];

export default function StatsBand() {
  const sectionRef = useRef(null);
  const countRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      countRefs.current.forEach((element, index) => {
        if (!element) return;

        const stat = COVERAGE_STATS[index];
        const counter = { value: 0 };

        gsap.to(counter, {
          value: stat.value,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            element.textContent = Math.round(counter.value)
              .toString()
              .padStart(stat.digits, "0");
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white border-y border-slate-100 py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COVERAGE_STATS.map((stat, index) => (
            <PastelHoverCard
              key={stat.label}
              theme={stat.theme}
              index={index}
              className="px-5 py-6 text-center h-full"
            >
              {(palette) => (
                <div className="flex flex-col items-center justify-center h-full">
                  <span
                    ref={(el) => {
                      countRefs.current[index] = el;
                    }}
                    className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors duration-300 group-hover:text-white ${palette.categoryClass}`}
                  >
                    {String(0).padStart(stat.digits, "0")}
                  </span>

                  <span className="mt-2 text-xs sm:text-sm font-semibold text-[#081C44] group-hover:text-white/95 transition-colors duration-300">
                    {stat.label}
                  </span>
                </div>
              )}
            </PastelHoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
