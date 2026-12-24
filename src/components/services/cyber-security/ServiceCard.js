"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import {
  CardArrowUpRight,
  getServiceLogo,
} from "@/components/services/shared/ServiceLogos";
import {
  CARD_CONFIG_BY_BASEPATH,
  getCyberCardConfig,
} from "@/components/services/cyber-security/cyberCardThemes";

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

  const routeCardMap = CARD_CONFIG_BY_BASEPATH[basePath];
  const isColorfulPhotoCard = Boolean(routeCardMap);

  const logoKey =
    service.id === "cloud-security" ? "cloud-security-service" : service.id;
  const LogoComponent = getServiceLogo(logoKey, service.icon);
  const colorfulCard = isColorfulPhotoCard
    ? getCyberCardConfig(service.id, routeCardMap)
    : null;
  const palette = colorfulCard?.palette;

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

      gsap.to([categoryRef.current, descRef.current].filter(Boolean), {
        color: "rgba(255, 255, 255, 0.9)",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (iconBoxRef.current) {
        gsap.to(iconBoxRef.current, {
          color: "#FFFFFF",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      gsap.to(arrowWrapRef.current, {
        backgroundColor: "#FFFFFF",
        borderColor: "#FFFFFF",
        color: palette ? palette.accent : "#0B4FF0",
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

      if (categoryRef.current) {
        gsap.to(categoryRef.current, {
          color: palette ? palette.accent : "#0B4FF0",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      gsap.to(descRef.current, {
        color: palette ? palette.descColor : "#5D687D",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (iconBoxRef.current) {
        gsap.to(iconBoxRef.current, {
          color: "#0B4FF0",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      gsap.to(arrowWrapRef.current, {
        backgroundColor: "#FFFFFF",
        borderColor: palette ? "rgba(8, 28, 68, 0.08)" : "#E6ECF5",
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
      className={`group relative flex flex-col justify-between h-full rounded-2xl border p-7 overflow-hidden hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0] ${
        isColorfulPhotoCard
          ? `min-h-[340px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08)] ${palette.cardClass}`
          : "min-h-[280px] bg-white border-[#E6ECF5] shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:shadow-[0_24px_50px_-12px_rgba(11,79,240,0.45)]"
      }`}
    >
      {/* Bottom-to-top GSAP reveal layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br pointer-events-none ${
          isColorfulPhotoCard ? palette.hoverGrad : "from-[#1261FF] to-[#0038C8]"
        }`}
      />

      {/* Subtle corner watermark mirroring the card emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -right-5 text-[#081C44]/[0.06] group-hover:text-white/[0.14] transition-colors duration-300"
      >
        <LogoComponent className="h-28 w-28" strokeWidth={1.15} watermark />
      </div>

      {/* Top header + description */}
      <div className="relative z-10 w-full">
        <div
          className={`flex items-start justify-between gap-4 ${
            isColorfulPhotoCard
              ? "pb-2"
              : "pb-5 border-b border-[#E6ECF5] group-hover:border-white/20 transition-colors duration-300"
          }`}
        >
          <div>
            <span
              ref={categoryRef}
              className={`block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5 transition-colors duration-300 ${
                isColorfulPhotoCard ? palette.categoryClass : "text-[#0B4FF0]"
              }`}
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
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white text-[#081C44] shadow-xs ${
              isColorfulPhotoCard ? "border-[#081C44]/10" : "border-[#E6ECF5]"
            }`}
          >
            <CardArrowUpRight />
          </span>
        </div>

        <p
          ref={descRef}
          className={`text-[13px] sm:text-sm leading-[1.6] ${
            isColorfulPhotoCard ? "mt-3 text-[#435066]" : "mt-5 text-[#5D687D] leading-[1.65]"
          }`}
        >
          {service.shortDescription || service.tagline}
        </p>
      </div>

      {/* Bottom card visual: user-added sub-route photo on cyber/software cards, graphic icon elsewhere */}
      {isColorfulPhotoCard ? (
        <div
          className={`relative z-10 w-full mt-6 overflow-hidden rounded-xl border border-black/[0.06] bg-white/75 ${
            colorfulCard.aspectClass || "aspect-[16/10]"
          }`}
        >
          <img
            src={colorfulCard.image}
            alt={colorfulCard.imageAlt}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/about-practice.jpg";
            }}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="relative z-10 w-full mt-8 flex items-center justify-between">
          <span
            ref={iconBoxRef}
            className="inline-flex items-center justify-center text-[#0B4FF0] transition-colors duration-300"
          >
            <LogoComponent className="h-12 w-12" />
          </span>
        </div>
      )}
    </Link>
  );
}
