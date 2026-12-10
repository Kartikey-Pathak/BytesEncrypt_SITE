"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import {
  CardArrowUpRight,
  getServiceLogo,
} from "@/components/services/shared/ServiceLogos";

export default function CategoryCard({ category, isSelected, onSelect }) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const arrowWrapRef = useRef(null);
  const ctxRef = useRef(null);

  const LogoComponent = getServiceLogo(category.id);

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
    if (bgLayerRef.current) {
      gsap.killTweensOf(bgLayerRef.current);
      gsap.set(bgLayerRef.current, { height: "0%" });
    }
    if (arrowWrapRef.current) {
      gsap.killTweensOf(arrowWrapRef.current);
      gsap.set(arrowWrapRef.current, { clearProps: "transform" });
    }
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

      gsap.to(arrowWrapRef.current, {
        scale: 1.06,
        duration: 0.35,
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

      gsap.to(arrowWrapRef.current, {
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(category.id)}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      onFocus={(e) => {
        if (e.currentTarget.matches?.(":focus-visible")) animateIn();
      }}
      onBlur={animateOut}
      aria-pressed={isSelected}
      className={`group relative flex flex-col justify-between min-h-[280px] h-full w-full text-left rounded-2xl bg-white p-7 overflow-hidden cursor-pointer shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:shadow-[0_24px_50px_-12px_rgba(11,79,240,0.45)] hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0] ${
        isSelected ? "border-2 border-[#0B4FF0]" : "border border-[#E6ECF5]"
      }`}
    >
      {/* Bottom-to-top GSAP reveal layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br from-[#1261FF] to-[#0038C8] pointer-events-none"
      />

      {/* Subtle corner watermark mirroring the card emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -right-5 text-[#081C44]/[0.06] group-hover:text-white/[0.14] transition-colors duration-300"
      >
        <LogoComponent className="h-28 w-28" strokeWidth={1.15} />
      </div>

      {/* Top header + description */}
      <div className="relative z-10 w-full">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6ECF5] group-hover:border-white/20 transition-colors duration-300">
          <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#081C44] group-hover:text-white leading-[1.3] tracking-[-0.015em] transition-colors duration-300">
            {category.title}
          </h3>

          <span
            ref={arrowWrapRef}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
              isSelected
                ? "border-[#0B4FF0]/35 bg-[#EEF4FE] text-[#0B4FF0] group-hover:border-white group-hover:bg-white group-hover:text-[#0B4FF0]"
                : "border-[#E6ECF5] bg-white text-[#081C44] group-hover:border-white group-hover:bg-white group-hover:text-[#0B4FF0]"
            }`}
          >
            <CardArrowUpRight />
          </span>
        </div>

        <p className="mt-5 text-[13px] sm:text-sm text-[#5D687D] group-hover:text-blue-100 leading-[1.65] transition-colors duration-300">
          {category.shortDescription}
        </p>
      </div>

      {/* Bottom circular emblem badge */}
      <div className="relative z-10 w-full mt-8 flex items-center justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2F6BFF] text-white shadow-[0_10px_24px_-6px_rgba(47,107,255,0.45)] group-hover:bg-white/20 group-hover:shadow-none transition-all duration-300">
          <LogoComponent className="h-6 w-6" strokeWidth={1.5} />
        </span>
      </div>
    </button>
  );
}
