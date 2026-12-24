"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMail01Icon,
  CircleCheckIcon,
} from "@hugeicons/core-free-icons";
import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import SidebarNavItem from "@/components/services/shared/SidebarNavItem";
import StaggeredFeatureCards from "@/components/services/shared/StaggeredFeatureCards";
import ProcessSteps from "@/components/services/shared/ProcessSteps";
import CertificationsSection from "@/components/about/CertificationsSection";
import { CardArrowUpRight } from "@/components/services/shared/ServiceLogos";
import { CYBER_CARD_THEMES } from "@/components/services/cyber-security/cyberCardThemes";
import { prefersReducedMotion, useHoverResetOnNavigate } from "@/lib/animations";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ABOUT_DATA } from "@/data/aboutData";
import { PILLARS } from "@/data/services";

function AboutPillarCard({ pillar }) {
  const cardRef = useRef(null);
  const bgLayerRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const arrowWrapRef = useRef(null);
  const ctxRef = useRef(null);

  const palette =
    CYBER_CARD_THEMES[pillar.theme] || CYBER_CARD_THEMES.indigo;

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
    <Link
      ref={cardRef}
      href={pillar.href}
      onClick={(e) => {
        resetImmediate();
        e.currentTarget.blur();
      }}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
      onFocus={(e) => {
        if (e.currentTarget.matches?.(":focus-visible")) animateIn();
      }}
      onBlur={animateOut}
      className={`group relative flex flex-col justify-between min-h-[340px] h-full rounded-2xl border p-7 overflow-hidden hover:-translate-y-1 transition-all duration-300 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0] ${palette.cardClass}`}
    >
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-0 bg-gradient-to-br ${palette.hoverGrad} pointer-events-none`}
      />

      <div className="relative z-10 w-full">
        <div className="flex items-start justify-between gap-4 pb-2">
          <h3
            ref={titleRef}
            className="font-display text-lg sm:text-[19px] font-bold text-[#081C44] leading-[1.3] tracking-[-0.015em]"
          >
            {pillar.title}
          </h3>

          <span
            ref={arrowWrapRef}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#081C44]/10 bg-white text-[#081C44] shadow-xs"
          >
            <CardArrowUpRight />
          </span>
        </div>

        <p
          ref={descRef}
          className="mt-3 text-[13px] sm:text-sm text-[#435066] leading-[1.6]"
        >
          {pillar.description}
        </p>
      </div>

      <div className="relative z-10 w-full mt-6 overflow-hidden rounded-xl border border-black/[0.06] bg-white/75 aspect-[16/10]">
        <img
          src={pillar.image}
          alt={pillar.imageAlt}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/about-practice.jpg";
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </Link>
  );
}

export default function AboutPageView() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C44]">
      <Navbar />

      <main className="flex-1">
        <ServiceBanner
          title={ABOUT_DATA.title}
          breadcrumbLabel="About Us"
          imageSrc={ABOUT_DATA.bannerImage}
          imageAlt={ABOUT_DATA.bannerImageAlt}
        />

        {/* Overview & Two-Column Practice Breakdown */}
        <section className="bg-white py-14 sm:py-20 border-b border-[#E6ECF5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Sidebar */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="space-y-2.5">
                  {PILLARS.map((pillar, idx) => (
                    <SidebarNavItem
                      key={pillar.id}
                      itemId={pillar.id}
                      index={idx}
                      label={pillar.title}
                      href={pillar.href}
                    />
                  ))}
                  <SidebarNavItem
                    label="Contact Us"
                    theme="teal"
                    href="#contact"
                  />
                </div>

                {/* Dark Navy Callout Card */}
                <div className="rounded-2xl bg-[#001F54] p-7 text-center text-white">
                  <p className="font-display text-lg font-bold leading-snug">
                    If You Need Any Help
                    <br />
                    Contact Us
                  </p>
                  <p className="mt-2 text-xs text-slate-300">
                    Speak directly with a Bytes Encrypt security engineer.
                  </p>
                  <a
                    href="mailto:contact@bytesencrypt.com"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] px-4 py-2.5 text-xs sm:text-[13px] font-medium text-white transition-colors w-full"
                  >
                    <HugeiconsIcon
                      icon={AiMail01Icon}
                      size={15}
                      strokeWidth={1.75}
                    />
                    <span>contact@bytesencrypt.com</span>
                  </a>
                </div>
              </aside>

              {/* Right Main Editorial Column */}
              <div className="lg:col-span-8 space-y-11">
                <div>
                  <p className="text-xs sm:text-[13px] font-semibold text-[#1F6FE5] mb-3">
                    {ABOUT_DATA.eyebrow}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                    {ABOUT_DATA.overviewHeading}
                  </h2>
                  <div className="mt-5 space-y-4">
                    {ABOUT_DATA.overviewParagraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base text-[#5D687D] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Featured Practice Photo */}
                <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)]">
                  <img
                    src={ABOUT_DATA.practicePhoto}
                    alt={ABOUT_DATA.practicePhotoAlt}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/approach-cyber.svg";
                    }}
                    className="w-full h-auto object-cover object-center aspect-[16/10]"
                  />
                </div>

                {/* Practice Highlights + Outcomes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-1">
                  <div className="space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                      {ABOUT_DATA.highlightsHeading}
                    </h3>
                    <ul className="space-y-3 pt-1">
                      {ABOUT_DATA.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#081C44] leading-relaxed"
                        >
                          <HugeiconsIcon
                            icon={CircleCheckIcon}
                            size={20}
                            strokeWidth={1.75}
                            className="text-white bg-gray-600 rounded-full shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                      {ABOUT_DATA.deliverablesHeading}
                    </h3>
                    <ul className="space-y-3 pt-1">
                      {ABOUT_DATA.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#5D687D] leading-relaxed"
                        >
                          <HugeiconsIcon
                            icon={CircleCheckIcon}
                            size={20}
                            strokeWidth={1.75}
                            className="text-white bg-[#1F6FE5] rounded-full shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Unified Practice Blueprint */}
                <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#0B0D12] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.1)]">
                  <img
                    src={ABOUT_DATA.blueprintImage}
                    alt={ABOUT_DATA.blueprintImageAlt}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/approach-cyber.svg";
                    }}
                    className="w-full h-auto object-contain aspect-[97/70]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <CertificationsSection
          heading={ABOUT_DATA.certificationsSection.heading}
          intro={ABOUT_DATA.certificationsSection.intro}
          items={ABOUT_DATA.certificationsSection.items}
          footnote={ABOUT_DATA.certificationsSection.footnote}
        />

        {/* Three Disciplines Grid */}
        <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                {ABOUT_DATA.pillarsHeading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                {ABOUT_DATA.pillarsDescription}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {ABOUT_DATA.pillars.map((pillar) => (
                <AboutPillarCard key={pillar.title} pillar={pillar} />
              ))}
            </div>
          </div>
        </section>

        {/* Staggered Principles Cards */}
        <StaggeredFeatureCards
          heading={ABOUT_DATA.principlesHeading}
          intro={ABOUT_DATA.principlesIntro}
          items={ABOUT_DATA.principles}
        />

        {/* 4-Step Process */}
        <ProcessSteps
          heading={ABOUT_DATA.processHeading}
          description={ABOUT_DATA.processDescription}
          steps={ABOUT_DATA.processSteps}
          backHref="/services/cyber-security"
          backLinkLabel="Explore Services"
        />

        {/* Practical Engineering Comparison */}
        <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                {ABOUT_DATA.differenceSection.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                {ABOUT_DATA.differenceSection.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)]">
                  <img
                    src={ABOUT_DATA.differenceSection.image}
                    alt={ABOUT_DATA.differenceSection.imageAlt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/about-practice.jpg";
                    }}
                    className={`w-full h-auto object-cover object-center ${
                      ABOUT_DATA.differenceSection.aspectClass || "aspect-[4/3]"
                    }`}
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-4">
                  {ABOUT_DATA.differenceSection.comparisons.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-xl border border-[#E6ECF5] bg-[#F5F8FD] p-4 sm:p-5 flex items-start gap-3"
                    >
                      <HugeiconsIcon
                        icon={CircleCheckIcon}
                        size={20}
                        strokeWidth={1.8}
                        className="text-white bg-[#1F6FE5] rounded-full shrink-0 mt-0.5"
                      />
                      <div>
                        <h3 className="font-display text-sm sm:text-base font-bold text-[#081C44]">
                          {item.label}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#5D687D] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Practice Banner */}
        {ABOUT_DATA.impactBanner && (
          <section className="relative overflow-hidden bg-[#001F54] text-white border-t border-[#E6ECF5] py-20 sm:py-24 lg:py-28">
            <img
              src={ABOUT_DATA.impactBanner.image}
              alt={ABOUT_DATA.impactBanner.imageAlt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/about-practice.jpg";
              }}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-50 select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#001F54]/95 via-[#001F54]/82 to-[#001F54]/50"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#7FB3FF]">
                    {ABOUT_DATA.impactBanner.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.025em] text-white leading-[1.12]">
                    {ABOUT_DATA.impactBanner.heading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                    {ABOUT_DATA.impactBanner.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] px-6 py-3.5 text-sm font-medium text-white transition-colors"
                  >
                    {ABOUT_DATA.impactBanner.ctaLabel}
                  </a>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  {ABOUT_DATA.impactBanner.highlights.map((item) => (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-white/15 bg-[#001F54]/75 backdrop-blur-md p-6"
                    >
                      <p className="font-mono text-xs font-semibold text-[#7FB3FF]">
                        {item.label}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
