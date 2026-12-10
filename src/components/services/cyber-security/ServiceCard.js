"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import {
  CardArrowUpRight,
  getServiceLogo,
} from "@/components/services/shared/ServiceLogos";

export default function ServiceCard({
  service,
  onSelect,
  basePath = "/services/cyber-security",
}) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const iconBoxRef = useRef(null);
  const categoryRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const arrowWrapRef = useRef(null);
  const ctxRef = useRef(null);

  const logoKey =
    service.id === "cloud-security" ? "cloud-security-service" : service.id;
  const LogoComponent = getServiceLogo(logoKey, service.icon);

  useEffect(() => {
    const cardEl = cardRef.current;
    if (!cardEl) return;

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
      categoryRef.current,
      descRef.current,
      iconBoxRef.current,
      arrowWrapRef.current,
    ].filter(Boolean);

    gsap.killTweensOf(targets);

    if (bgLayerRef.current) {
      gsap.set(bgLayerRef.current, { height: "0%" });
    }
    gsap.set(
      [
        titleRef.current,
        categoryRef.current,
        descRef.current,
        iconBoxRef.current,
        arrowWrapRef.current,
      ].filter(Boolean),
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

      gsap.to([categoryRef.current, descRef.current], {
        color: "rgba(255, 255, 255, 0.88)",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(iconBoxRef.current, {
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        color: "#FFFFFF",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(arrowWrapRef.current, {
        backgroundColor: "#FFFFFF",
        borderColor: "#FFFFFF",
        color: "#0B4FF0",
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

      gsap.to(categoryRef.current, {
        color: "#0B4FF0",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(descRef.current, {
        color: "#5D687D",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(iconBoxRef.current, {
        backgroundColor: "#2F6BFF",
        color: "#FFFFFF",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(arrowWrapRef.current, {
        backgroundColor: "#FFFFFF",
        borderColor: "#E6ECF5",
        color: "#081C44",
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  return (
    <Link
      ref={cardRef}
      href={`${basePath}/${service.id}`}
      data-service-card
      onClick={(e) => {
        resetImmediate();
        e.currentTarget.blur();
        onSelect?.(service);
      }}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      onFocus={(e) => {
        if (e.currentTarget.matches?.(":focus-visible")) animateIn();
      }}
      onBlur={animateOut}
      className="group relative flex flex-col justify-between min-h-[280px] h-full rounded-2xl bg-white border border-[#E6ECF5] p-7 overflow-hidden shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:shadow-[0_24px_50px_-12px_rgba(11,79,240,0.45)] hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0]"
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
          <div>
            <span
              ref={categoryRef}
              className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0B4FF0] mb-1.5 transition-colors duration-300"
            >
              {service.category || service.groupLabel}
            </span>
            <h3
              ref={titleRef}
              className="font-display text-lg sm:text-[19px] font-bold text-[#081C44] leading-[1.3] tracking-[-0.015em]"
            >
              {service.title}
            </h3>
          </div>

          <span
            ref={arrowWrapRef}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6ECF5] bg-white text-[#081C44]"
          >
            <CardArrowUpRight />
          </span>
        </div>

        <p
          ref={descRef}
          className="mt-5 text-[13px] sm:text-sm leading-[1.65] text-[#5D687D]"
        >
          {service.shortDescription || service.tagline}
        </p>
      </div>

      {/* Bottom circular emblem badge */}
      <div className="relative z-10 w-full mt-8 flex items-center justify-between">
        <span
          ref={iconBoxRef}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2F6BFF] text-white shadow-[0_10px_24px_-6px_rgba(47,107,255,0.45)] group-hover:shadow-none transition-shadow duration-300"
        >
          <LogoComponent className="h-6 w-6" strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
