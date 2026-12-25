"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import { getServiceItemTheme } from "@/components/services/cyber-security/cyberCardThemes";
import { getCardPalette } from "@/components/services/shared/PastelHoverCard";

export default function SidebarNavItem({
  label,
  itemId,
  theme,
  index = 0,
  isActive,
  onClick,
  href,
}) {
  const btnRef = useRef(null);
  const bgLayerRef = useRef(null);
  const ctxRef = useRef(null);

  const palette = getCardPalette(theme || getServiceItemTheme(itemId), index);

  useEffect(() => {
    if (!btnRef.current) return;
    ctxRef.current = gsap.context(() => {
      gsap.set(bgLayerRef.current, { height: "0%" });
    }, btnRef);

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

  useEffect(() => {
    if (isActive) resetImmediate();
  }, [isActive]);

  const animateIn = () => {
    if (prefersReducedMotion() || !btnRef.current || isActive) return;
    ctxRef.current?.add(() => {
      gsap.to(bgLayerRef.current, {
        height: "100%",
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  const animateOut = () => {
    if (prefersReducedMotion() || !btnRef.current) return;
    ctxRef.current?.add(() => {
      gsap.to(bgLayerRef.current, {
        height: "0%",
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  const className = `group relative overflow-hidden w-full flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-300 cursor-pointer ${
    isActive
      ? `border-transparent bg-gradient-to-br ${palette.hoverGrad} text-white shadow-[0_14px_30px_-10px_rgba(8,28,68,0.28)]`
      : `${palette.cardClass} text-[#081C44]`
  }`;

  const content = (
    <>
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br ${palette.hoverGrad} pointer-events-none`}
      />

      <span className="relative z-10 truncate pr-2 group-hover:text-white transition-colors duration-300">
        {label}
      </span>

      <HugeiconsIcon
        icon={ArrowRight01Icon}
        size={16}
        strokeWidth={1.75}
        className={`relative z-10 shrink-0 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 ${
          isActive ? "text-white" : palette.categoryClass
        }`}
      />
    </>
  );

  if (href) {
    return (
      <Link
        ref={btnRef}
        href={href}
        onClick={(e) => {
          resetImmediate();
          onClick?.(e);
          e.currentTarget.blur();
        }}
        onMouseEnter={animateIn}
        onMouseLeave={animateOut}
        onFocus={(e) => {
          if (e.currentTarget.matches?.(":focus-visible")) animateIn();
        }}
        onBlur={animateOut}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onClick}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      onFocus={(e) => {
        if (e.currentTarget.matches?.(":focus-visible")) animateIn();
      }}
      onBlur={animateOut}
      className={className}
    >
      {content}
    </button>
  );
}
