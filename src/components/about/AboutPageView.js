"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CircleCheckIcon,
  HappyIcon,
  SmileIcon,
} from "@hugeicons/core-free-icons";
import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import SidebarNavItem from "@/components/services/shared/SidebarNavItem";
import SidebarHelpCard from "@/components/services/shared/SidebarHelpCard";
import PastelHoverCard, {
  getCardPalette,
} from "@/components/services/shared/PastelHoverCard";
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
import SafeImage from "@/components/ui/SafeImage";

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
        <SafeImage
          src={pillar.image}
          alt={pillar.imageAlt}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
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

                {/* Contact Callout Card */}
                <SidebarHelpCard />
              </aside>

              {/* Right Main Editorial Column */}
              <div className="lg:col-span-8 space-y-11">
                <div>
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] px-4 py-1.5 text-xs font-bold tracking-[0.04em] text-white shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-4">
                    {ABOUT_DATA.eyebrow}
                  </span>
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
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)]">
                  <SafeImage
                    src={ABOUT_DATA.practicePhoto}
                    fallbackSrc="/approach-cyber.svg"
                    alt={ABOUT_DATA.practicePhotoAlt}
                    preload
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Practice Highlights + Outcomes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-1">
                  <div className="space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                      {ABOUT_DATA.highlightsHeading}
                    </h3>
                    <ul className="space-y-3.5 pt-1">
                      {ABOUT_DATA.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#081C44] leading-relaxed"
                        >
                          <span className="inline-flex h-7 w-7 rounded-full bg-[#EEF4FE] border border-[#C9E0FC] text-[#0B4FF0] items-center justify-center shrink-0 mt-0.5">
                            <HugeiconsIcon
                              icon={SmileIcon}
                              size={16}
                              strokeWidth={1.9}
                            />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                      {ABOUT_DATA.deliverablesHeading}
                    </h3>
                    <ul className="space-y-3.5 pt-1">
                      {ABOUT_DATA.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#5D687D] leading-relaxed"
                        >
                          <span className="inline-flex h-7 w-7 rounded-full bg-[#E6F5EC] border border-[#C9E9D5] text-[#047857] items-center justify-center shrink-0 mt-0.5">
                            <HugeiconsIcon
                              icon={HappyIcon}
                              size={16}
                              strokeWidth={1.9}
                            />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Unified Practice Blueprint */}
                <div className="relative aspect-[97/70] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#0B0D12] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.1)]">
                  <SafeImage
                    src={ABOUT_DATA.blueprintImage}
                    fallbackSrc="/approach-cyber.svg"
                    alt={ABOUT_DATA.blueprintImageAlt}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-contain"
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
                <div
                  className={`relative overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)] ${
                    ABOUT_DATA.differenceSection.aspectClass || "aspect-[4/3]"
                  }`}
                >
                  <SafeImage
                    src={ABOUT_DATA.differenceSection.image}
                    alt={ABOUT_DATA.differenceSection.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-4">
                  {ABOUT_DATA.differenceSection.comparisons.map((item, idx) => (
                    <PastelHoverCard
                      key={item.label}
                      as="li"
                      index={idx}
                      className="rounded-xl p-4 sm:p-5"
                    >
                      {(palette) => (
                        <div className="flex items-start gap-3">
                          <span
                            className={`inline-flex h-7 w-7 rounded-full bg-white/85 border border-black/5 items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/25 group-hover:text-white ${palette.categoryClass}`}
                          >
                            <HugeiconsIcon
                              icon={SmileIcon}
                              size={16}
                              strokeWidth={1.9}
                            />
                          </span>
                          <div>
                            <h3 className="font-display text-sm sm:text-base font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                              {item.label}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      )}
                    </PastelHoverCard>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Practice Banner */}
        {ABOUT_DATA.impactBanner && (
          <section className="relative z-0 overflow-hidden bg-[#12151B] text-white border-t border-[#E6ECF5] pt-20 sm:pt-24 lg:pt-28 pb-28 sm:pb-32 lg:pb-36">
            <SafeImage
              src={ABOUT_DATA.impactBanner.image}
              alt={ABOUT_DATA.impactBanner.imageAlt}
              sizes="100vw"
              className="object-cover object-center opacity-50 select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0D0F14]/70 via-[#12151B]/65 to-[#14171F]/80"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
                    {ABOUT_DATA.impactBanner.eyebrow}
                  </span>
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
                  {ABOUT_DATA.impactBanner.highlights.map((item, idx) => {
                    const highlightPalette = getCardPalette(
                      idx === 0 ? "indigo" : "teal",
                      idx
                    );
                    return (
                      <article
                        key={item.title}
                        className="rounded-2xl border border-white/15 bg-[#12151B]/75 backdrop-blur-md p-6"
                      >
                        <span
                          className={`inline-flex items-center rounded-full border border-white/20 bg-gradient-to-r ${highlightPalette.hoverGrad} px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white shadow-xs`}
                        >
                          {item.label}
                        </span>
                        <h3 className="mt-2 font-display text-lg font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                          {item.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        <ContactSection overlapTop />
      </main>

      <Footer />
    </div>
  );
}
