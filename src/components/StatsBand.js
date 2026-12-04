"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COVERAGE_STATS = [
  { value: 11, digits: 2, label: "Cyber Security Services" },
  { value: 6, digits: 2, label: "Software Development Services" },
  { value: 5, digits: 2, label: "Training Programs" },
  { value: 1, digits: 2, label: "Free Retest Included" },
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
      className="bg-[#F8FAFC] border-y border-slate-100 py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
          {COVERAGE_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="py-5 lg:py-2 px-4 text-center flex flex-col items-center justify-center"
            >
              <span
                ref={(el) => {
                  countRefs.current[index] = el;
                }}
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081C44]"
              >
                {String(0).padStart(stat.digits, "0")}
              </span>

              <span className="mt-1.5 text-xs sm:text-sm font-medium text-[#5D687D]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}