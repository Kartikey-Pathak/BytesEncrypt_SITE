"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

export default function ServiceBanner({
  title,
  breadcrumbLabel,
  parentBreadcrumb = null,
  imageSrc = "/why-choose-office.jpg",
  imageAlt = "Bytes Encrypt engineering workspace",
}) {
  const bannerRef = useRef(null);

  useEffect(() => {
    if (!bannerRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-banner-item]",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      className="relative bg-[#001F54] text-white overflow-hidden"
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/approach-cyber.svg";
        }}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-30 select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#001F54]/75"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
        <h1
          data-banner-item
          className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white"
        >
          {title}
        </h1>

        <nav
          data-banner-item
          aria-label="Breadcrumb"
          className="mt-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium"
        >
          <Link
            href="/"
            className="text-blue-100 hover:text-white transition-colors"
          >
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <span aria-hidden="true" className="text-blue-100/70">
                &gt;
              </span>
              <Link
                href={parentBreadcrumb.href}
                className="text-blue-100 hover:text-white transition-colors"
              >
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <span aria-hidden="true" className="text-blue-100/70">
            &gt;
          </span>
          <span className="text-[#3B82F6]">{breadcrumbLabel || title}</span>
        </nav>
      </div>
    </section>
  );
}
