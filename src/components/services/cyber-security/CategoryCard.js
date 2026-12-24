"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import {
  CardArrowUpRight,
  getServiceLogo,
} from "@/components/services/shared/ServiceLogos";
import {
  CATEGORY_CARD_CONFIG,
  getCyberCardConfig,
} from "@/components/services/cyber-security/cyberCardThemes";

export default function CategoryCard({ category, isSelected, onSelect }) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const arrowWrapRef = useRef(null);
  const ctxRef = useRef(null);

  const LogoComponent = getServiceLogo(category.id);
  const { image, imageAlt, palette } = getCyberCardConfig(
    category.id,
    CATEGORY_CARD_CONFIG
  );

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
    const targets = [
      bgLayerRef.current,
      titleRef.current,
      descRef.current,
      arrowWrapRef.current,
    ].filter(Boolean);

    gsap.killTweensOf(targets);

    if (bgLayerRef.current) {
      gsap.set(bgLayerRef.current, { height: "0%" });
    }
    gsap.set(
      [titleRef.current, descRef.current, arrowWrapRef.current].filter(Boolean),
      { clearProps: "color,backgroundColor,borderColor,transform" }
    );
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

      gsap.to(titleRef.current, {
        color: "#FFFFFF",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(descRef.current, {
        color: "rgba(255, 255, 255, 0.9)",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(arrowWrapRef.current, {
        backgroundColor: "#FFFFFF",
        borderColor: "#FFFFFF",
        color: palette.accent,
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

      gsap.to(titleRef.current, {
        color: "#081C44",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(descRef.current, {
        color: palette.descColor,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(arrowWrapRef.current, {
        backgroundColor: "#FFFFFF",
        borderColor: "rgba(8, 28, 68, 0.08)",
        color: "#081C44",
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
      className={`group relative flex flex-col justify-between min-h-[300px] h-full w-full text-left rounded-2xl border p-6 overflow-hidden cursor-pointer shadow-[0_14px_38px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0] ${
        palette.cardClass
      } ${isSelected ? "ring-2 ring-[#081C44]/75 ring-offset-2" : ""}`}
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
        className="pointer-events-none absolute -bottom-5 -right-5 text-[#081C44]/[0.05] group-hover:text-white/[0.14] transition-colors duration-300"
      >
        <LogoComponent className="h-28 w-28" strokeWidth={1.15} watermark />
      </div>

      {/* Top header + description */}
      <div className="relative z-10 w-full">
        <div className="flex items-start justify-between gap-3">
          <h3
            ref={titleRef}
            className="font-display text-lg sm:text-[19px] font-bold text-[#081C44] leading-[1.28] tracking-[-0.015em]"
          >
            {category.title}
          </h3>

          <span
            ref={arrowWrapRef}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#081C44]/10 bg-white text-[#081C44] shadow-xs"
          >
            <CardArrowUpRight />
          </span>
        </div>

        <p
          ref={descRef}
          className="mt-3 text-[13px] text-[#435066] leading-[1.6]"
        >
          {category.shortDescription}
        </p>
      </div>

      {/* Bottom category visual */}
      <div className="relative z-10 w-full mt-5 overflow-hidden rounded-xl border border-black/[0.06] bg-white/75 aspect-[16/10]">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/about-practice.jpg";
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </button>
  );
}
