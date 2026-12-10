"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import { Certificate01Icon } from "@hugeicons/core-free-icons";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";

function CertificationCard({ item }) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const ctxRef = useRef(null);

  useEffect(() => {
    if (!cardRef.current) return;
    ctxRef.current = gsap.context(() => {
      gsap.set(bgLayerRef.current, { height: "0%" });
    }, cardRef);

    return () => {
      if (ctxRef.current) ctxRef.current.revert();
    };
  }, []);

  const resetImmediate = () => {
    if (!bgLayerRef.current) return;
    gsap.killTweensOf(bgLayerRef.current);
    gsap.set(bgLayerRef.current, { height: "0%" });
  };

  useHoverResetOnNavigate(resetImmediate);

  const animateIn = () => {
    if (prefersReducedMotion() || !cardRef.current) return;
    ctxRef.current?.add(() => {
      gsap.to(bgLayerRef.current, {
        height: "100%",
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  const animateOut = () => {
    if (prefersReducedMotion() || !cardRef.current) return;
    ctxRef.current?.add(() => {
      gsap.to(bgLayerRef.current, {
        height: "0%",
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      className="group relative overflow-hidden rounded-2xl border border-[#E6ECF5] bg-white p-7 flex flex-col justify-between text-[#081C44] shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:shadow-[0_24px_50px_-12px_rgba(11,79,240,0.45)] hover:-translate-y-1 transition-all duration-300"
    >
      {/* Bottom-to-top GSAP cobalt fill */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br from-[#1261FF] to-[#0038C8] pointer-events-none"
      />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E6ECF5] group-hover:border-white/20 transition-colors duration-300">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-display text-2xl font-extrabold tracking-tight text-[#081C44] group-hover:text-white transition-colors duration-300">
                {item.code}
              </span>
              {item.tag && (
                <span className="rounded-md bg-[#EEF4FE] px-2.5 py-1 text-[11px] font-semibold text-[#0B4FF0] group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                  {item.tag}
                </span>
              )}
            </div>

            <span className="h-10 w-10 rounded-lg bg-[#F0F5FF] text-[#0B4FF0] group-hover:bg-white/15 group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
              <HugeiconsIcon
                icon={Certificate01Icon}
                size={20}
                strokeWidth={1.75}
              />
            </span>
          </div>

          <h3 className="mt-5 font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-white leading-snug transition-colors duration-300">
            {item.fullName}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#5D687D] group-hover:text-blue-100 transition-colors duration-300">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function CertificationsSection({
  heading,
  intro,
  items = [],
  footnote,
}) {
  if (!items.length) return null;

  return (
    <section className="bg-[#F5F8FD] border-b border-[#E6ECF5] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
            {heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
            {intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {items.map((item) => (
            <CertificationCard key={item.code} item={item} />
          ))}
        </div>

        {footnote && (
          <p className="mt-8 text-sm text-[#5D687D] leading-relaxed max-w-3xl">
            {footnote}
          </p>
        )}
      </div>
    </section>
  );
}
