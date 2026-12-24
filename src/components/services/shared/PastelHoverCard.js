"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import { CYBER_CARD_THEMES } from "@/components/services/cyber-security/cyberCardThemes";

const THEME_SEQUENCE = [
  "indigo",
  "sky",
  "mint",
  "lilac",
  "peach",
  "teal",
  "rose",
  "slate",
];

export function getCardPalette(theme, index = 0) {
  const key = theme || THEME_SEQUENCE[index % THEME_SEQUENCE.length];
  return CYBER_CARD_THEMES[key] || CYBER_CARD_THEMES.indigo;
}

export default function PastelHoverCard({
  theme,
  index = 0,
  className = "",
  as = "article",
  children,
}) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const ctxRef = useRef(null);

  const palette = getCardPalette(theme, index);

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

  const Tag = as;

  return (
    <Tag
      ref={cardRef}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      className={`group relative overflow-hidden rounded-2xl border shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 ${palette.cardClass} ${className}`}
    >
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br ${palette.hoverGrad} pointer-events-none`}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {typeof children === "function" ? children(palette) : children}
      </div>
    </Tag>
  );
}
