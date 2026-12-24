"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import { CardArrowUpRight, getServiceLogo } from "./ServiceLogos";
import { getCardPalette } from "@/components/services/shared/PastelHoverCard";

export default function ServiceCategoryCard({ item, isSelected, onSelect }) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const arrowWrapRef = useRef(null);
  const ctxRef = useRef(null);

  const LogoComponent = getServiceLogo(item.id, item.icon);
  const palette = getCardPalette(null, item.number ? Number(item.number) - 1 : 0);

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
      onClick={() => onSelect(item.id)}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      onFocus={(e) => {
        if (e.currentTarget.matches?.(":focus-visible")) animateIn();
      }}
      onBlur={animateOut}
      aria-pressed={isSelected}
      className={`group relative flex flex-col justify-between min-h-[280px] h-full w-full text-left rounded-2xl p-7 overflow-hidden cursor-pointer shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0] ${
        palette.cardClass
      } ${isSelected ? "ring-2 ring-[#081C44]/75 ring-offset-2" : "border"}`}
    >
      {/* Bottom-to-top GSAP reveal layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br ${palette.hoverGrad} pointer-events-none`}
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
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#081C44]/10 group-hover:border-white/20 transition-colors duration-300">
          <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#081C44] group-hover:text-white leading-[1.3] tracking-[-0.015em] transition-colors duration-300">
            {item.title}
          </h3>

          <span
            ref={arrowWrapRef}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#081C44]/10 bg-white text-[#081C44] shadow-xs group-hover:border-white group-hover:bg-white transition-colors duration-300"
          >
            <CardArrowUpRight />
          </span>
        </div>

        <p className="mt-5 text-[13px] sm:text-sm text-[#435066] group-hover:text-white/90 leading-[1.65] transition-colors duration-300">
          {item.shortDescription}
        </p>
      </div>

      {/* Bottom circular emblem badge */}
      <div className="relative z-10 w-full mt-8 flex items-center justify-between">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#081C44]/10 ${palette.categoryClass} shadow-xs group-hover:bg-white/20 group-hover:border-white/20 group-hover:text-white group-hover:shadow-none transition-all duration-300`}
        >
          <LogoComponent className="h-6 w-6" strokeWidth={1.5} />
        </span>
      </div>
    </button>
  );
}
