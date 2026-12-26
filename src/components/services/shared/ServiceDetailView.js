"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  HappyIcon,
  SmileIcon,
} from "@hugeicons/core-free-icons";
import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import SidebarNavItem from "@/components/services/shared/SidebarNavItem";
import SidebarHelpCard from "@/components/services/shared/SidebarHelpCard";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StaggeredFeatureCards from "@/components/services/shared/StaggeredFeatureCards";
import ProcessSteps from "@/components/services/shared/ProcessSteps";
import OfferingsQuoteBand from "@/components/services/shared/OfferingsQuoteBand";
import PastelHoverCard, {
  getCardPalette,
} from "@/components/services/shared/PastelHoverCard";
import { getServiceItemTheme } from "@/components/services/cyber-security/cyberCardThemes";
import SafeImage from "@/components/ui/SafeImage";

export default function ServiceDetailView({
  detail,
  sidebarItems,
  basePath,
  parentBreadcrumb,
  backLinkLabel,
  highlightsHeading = "Why teams choose this engagement",
  comparisonOtherLabel = "Automated Scanners & Typical Vendors",
  calloutDescription = "Speak directly with a Bytes Encrypt security engineer.",
  enhancedLayout = false,
}) {
  const detailPalette = getCardPalette(getServiceItemTheme(detail.slug), 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C44]">
      <Navbar />

      <main className="flex-1">
        <ServiceBanner
          title={detail.title}
          breadcrumbLabel={detail.title}
          parentBreadcrumb={parentBreadcrumb}
          imageSrc={detail.heroImage}
          imageAlt={`${detail.title} — ${detail.category}`}
        />

        {/* Overview & Two-Column Service Breakdown */}
        <section className="bg-white py-14 sm:py-20 border-b border-[#E6ECF5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Sidebar */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="space-y-2.5">
                  {sidebarItems.map((item, idx) => (
                    <SidebarNavItem
                      key={item.id}
                      itemId={item.id}
                      index={idx}
                      label={item.title}
                      isActive={item.id === detail.slug}
                      href={`${basePath}/${item.id}`}
                    />
                  ))}
                </div>

                {/* Contact Callout Card */}
                <SidebarHelpCard description={calloutDescription} />
              </aside>

              {/* Right Main Editorial Column */}
              <div className="lg:col-span-8 space-y-11">
                <div>
                  <span
                    className={`inline-flex items-center rounded-full bg-gradient-to-r ${detailPalette.hoverGrad} px-4 py-1.5 text-xs font-bold tracking-[0.04em] text-white shadow-sm mb-4`}
                  >
                    {detail.category} — {detail.tagline}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                    {detail.overviewHeading}
                  </h2>
                  <div className="mt-5 space-y-4">
                    {detail.overviewParagraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base text-[#5D687D] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Featured Service Photo */}
                <div
                  className={`relative overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)] ${
                    detail.heroImageAspect || "aspect-[16/10]"
                  }`}
                >
                  <SafeImage
                    src={detail.heroImage}
                    alt={`${detail.title} assessment environment`}
                    preload
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Highlights + Deliverables */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-1">
                  <div className="space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                      {highlightsHeading}
                    </h3>
                    <ul className="space-y-3.5 pt-1">
                      {detail.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm text-[#081C44] leading-relaxed"
                        >
                          <span className="inline-flex h-7 w-7 rounded-full bg-[#EEF4FE] border border-[#C9E0FC] text-[#0B4FF0] items-center justify-center shrink-0 mt-0.5">
                            <HugeiconsIcon
                              icon={SmileIcon}
                              size={16}
                              strokeWidth={1.9}
                            />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                      {detail.deliverablesHeading}
                    </h3>
                    <ul className="space-y-3.5 pt-1">
                      {detail.deliverables.map((item) => (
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

                {/* Service Visual Blueprint */}
                <div className="relative aspect-[97/70] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#0B0D12] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.1)]">
                  <SafeImage
                    src={detail.secondaryImage}
                    fallbackSrc="/approach-cyber.svg"
                    alt={`${detail.title} technical overview`}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focus Areas Grid */}
        <section className="bg-[#F5F8FD] py-16 sm:py-20 border-b border-[#E6ECF5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {detail.focusImage ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                    {detail.focusHeading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                    {detail.focusDescription}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)] ${
                      detail.focusImageAspect || "aspect-[16/10]"
                    }`}
                  >
                    <SafeImage
                      src={detail.focusImage}
                      alt={
                        detail.focusImageAlt ||
                        `${detail.title} operational environment`
                      }
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                  {detail.focusHeading}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  {detail.focusDescription}
                </p>
              </div>
            )}

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {detail.focusAreas.map((area, index) => (
                <PastelHoverCard
                  key={area.title}
                  index={index}
                  className="p-7 h-full"
                >
                  {(palette) => (
                    <div>
                      <p
                        className={`font-mono text-xs font-semibold ${palette.categoryClass} group-hover:text-white mb-3 transition-colors duration-300`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#081C44] group-hover:text-white leading-snug transition-colors duration-300">
                        {area.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                        {area.description}
                      </p>
                    </div>
                  )}
                </PastelHoverCard>
              ))}
            </div>
          </div>
        </section>

        {/* Staggered Feature Cards (Software Development & Training) */}
        {enhancedLayout && detail.advantagesSection && (
          <StaggeredFeatureCards
            heading={detail.advantagesSection.heading}
            intro={detail.advantagesSection.intro}
            items={detail.advantagesSection.items}
            image={detail.advantagesSection.image}
            imageAlt={detail.advantagesSection.imageAlt}
          />
        )}

        {/* Engagement Methodology */}
        {enhancedLayout ? (
          <ProcessSteps
            heading={detail.methodologyHeading}
            description={detail.methodologyDescription}
            steps={detail.processSteps}
            backHref={basePath}
            backLinkLabel={backLinkLabel}
          />
        ) : (
          <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                    {detail.methodologyHeading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                    {detail.methodologyDescription}
                  </p>
                </div>

                <Link
                  href={basePath}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FE5] hover:underline shrink-0"
                >
                  <HugeiconsIcon
                    icon={ArrowLeft01Icon}
                    size={16}
                    strokeWidth={1.75}
                  />
                  <span>{backLinkLabel}</span>
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {detail.processSteps.map((step, index) => (
                  <PastelHoverCard
                    key={step.step}
                    index={index}
                    className="p-6 h-full"
                  >
                    {(palette) => (
                      <div>
                        <p
                          className={`font-mono text-xs font-semibold ${palette.categoryClass} group-hover:text-white transition-colors duration-300`}
                        >
                          Step {step.step}
                        </p>
                        <h3 className="mt-3 font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-white leading-snug transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                          {step.description}
                        </p>
                      </div>
                    )}
                  </PastelHoverCard>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service Real-World Story & Visual (Cyber Security sub-routes) */}
        {detail.serviceStorySection && (
          <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                  {detail.serviceStorySection.heading}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  {detail.serviceStorySection.intro}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7">
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)] ${
                      detail.serviceStorySection.aspectClass || "aspect-[4/3]"
                    }`}
                  >
                    <SafeImage
                      src={detail.serviceStorySection.image}
                      alt={detail.serviceStorySection.imageAlt}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-4">
                    {detail.serviceStorySection.points.map((item, idx) => (
                      <PastelHoverCard
                        key={item.title}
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
                                {item.title}
                              </h3>
                              <p className="mt-1 text-xs sm:text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                                {item.description}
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
        )}

        {/* How Are We Different */}
        {detail.differenceSection &&
          (enhancedLayout ? (
            <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                    {detail.differenceSection.heading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                    {detail.differenceSection.intro}
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Image Left */}
                  <div className="lg:col-span-7">
                    <div
                      className={`relative overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)] ${
                        detail.differenceSection.aspectClass ||
                        detail.differenceSection.imageAspect ||
                        "aspect-[16/10]"
                      }`}
                    >
                      <SafeImage
                        src={detail.differenceSection.image}
                        alt={detail.differenceSection.imageAlt}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Text & Points Right */}
                  <div className="lg:col-span-5">
                    <ul className="space-y-4">
                      {detail.differenceSection.comparisons.map((item, idx) => (
                        <PastelHoverCard
                          key={item.label}
                          as="li"
                          index={idx + 2}
                          className="rounded-xl p-4 sm:p-5"
                        >
                          {(palette) => (
                            <div className="flex items-start gap-3">
                              <span
                                className={`inline-flex h-7 w-7 rounded-full bg-white/85 border border-black/5 items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/25 group-hover:text-white ${palette.categoryClass}`}
                              >
                                <HugeiconsIcon
                                  icon={HappyIcon}
                                  size={16}
                                  strokeWidth={1.9}
                                />
                              </span>
                              <div>
                                <h3 className="font-display text-sm sm:text-base font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                                  {item.label}
                                </h3>
                                <p className="mt-1 text-xs sm:text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                                  {item.bytesEncrypt}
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
          ) : (
            <section className="relative bg-white py-16 sm:py-24 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
              >
                <SafeImage
                  src={detail.differenceSection.image}
                  alt={detail.differenceSection.imageAlt}
                  sizes="100vw"
                  className="object-cover object-right lg:object-center select-none"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white via-white/92 to-white/80 lg:hidden"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.34) 28%, rgba(255,255,255,0.94) 48%, rgba(255,255,255,1) 60%)",
                }}
              />

              <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7">
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                      {detail.differenceSection.heading}
                    </h2>
                    <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                      {detail.differenceSection.intro}
                    </p>

                    <div className="mt-8 space-y-4">
                      {detail.differenceSection.comparisons.map((item, idx) => (
                        <PastelHoverCard
                          key={item.label}
                          index={idx}
                          className="p-5"
                        >
                          {(palette) => (
                            <div>
                              <h3 className="font-display text-base font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                                {item.label}
                              </h3>
                              <div className="mt-3 pt-3 border-t border-black/10 group-hover:border-white/20 grid grid-cols-1 sm:grid-cols-2 gap-4 transition-colors duration-300">
                                <div>
                                  <p className="text-xs font-semibold text-[#5D687D] group-hover:text-white/75 mb-1 transition-colors duration-300">
                                    {comparisonOtherLabel}
                                  </p>
                                  <p className="text-xs sm:text-[13px] text-[#435066] group-hover:text-white/85 leading-relaxed transition-colors duration-300">
                                    {item.other}
                                  </p>
                                </div>
                                <div>
                                  <p
                                    className={`text-xs font-semibold group-hover:text-white mb-1 transition-colors duration-300 ${palette.categoryClass}`}
                                  >
                                    Bytes Encrypt
                                  </p>
                                  <p className="text-xs sm:text-[13px] text-[#081C44] group-hover:text-white leading-relaxed transition-colors duration-300">
                                    {item.bytesEncrypt}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </PastelHoverCard>
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
                </div>
              </div>
            </section>
          ))}

        {/* Route-Specific Impact Banner (Cyber Security sub-routes) */}
        {detail.impactBanner && (
          <section className="relative overflow-hidden bg-[#12151B] text-white border-t border-[#E6ECF5] py-20 sm:py-24 lg:py-28">
            <SafeImage
              src={detail.impactBanner.image}
              alt={detail.impactBanner.imageAlt}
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
                  <span
                    className={`inline-flex items-center rounded-full border border-white/20 bg-gradient-to-r ${detailPalette.hoverGrad} px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm`}
                  >
                    {detail.impactBanner.eyebrow}
                  </span>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.025em] text-white leading-[1.12]">
                    {detail.impactBanner.heading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                    {detail.impactBanner.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] px-6 py-3.5 text-sm font-medium text-white transition-colors"
                  >
                    {detail.impactBanner.ctaLabel || "Discuss This Engagement"}
                  </a>
                </div>

                {detail.impactBanner.highlights?.length > 0 && (
                  <div className="lg:col-span-5 space-y-4">
                    {detail.impactBanner.highlights.map((item, idx) => {
                      const highlightPalette = getCardPalette(
                        idx === 0 ? getServiceItemTheme(detail.slug) : null,
                        idx + 2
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
                )}
              </div>
            </div>
          </section>
        )}

        {/* Timeline & Investment Transparency */}
        {!detail.impactBanner && detail.investmentSection && (
          <section className="bg-[#F5F8FD] border-t border-[#E6ECF5] py-16 sm:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                  {detail.investmentSection.heading}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  {detail.investmentSection.intro}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
                <article className="rounded-2xl border border-[#E6ECF5] bg-white p-7">
                  <p className="font-mono text-xs font-semibold text-[#1F6FE5]">
                    01 — Timeline
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#081C44]">
                    Predictable Schedule
                  </h3>
                  <p className="mt-3 text-sm text-[#5D687D] leading-relaxed">
                    {detail.investmentSection.timeline}
                  </p>
                </article>

                <article className="rounded-2xl border border-[#E6ECF5] bg-white p-7">
                  <p className="font-mono text-xs font-semibold text-[#1F6FE5]">
                    02 — Pricing
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#081C44]">
                    Tailored Scope
                  </h3>
                  <p className="mt-3 text-sm text-[#5D687D] leading-relaxed">
                    {detail.investmentSection.pricing}
                  </p>
                </article>
              </div>

              <div className="mt-5 rounded-2xl border border-[#E6ECF5] bg-white p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-sm sm:text-base text-[#081C44] font-medium leading-relaxed">
                    {detail.investmentSection.valueNote}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#1F6FE5]">
                    {detail.investmentSection.pricingModel}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] px-6 py-3 text-[13px] font-medium text-white transition-colors shrink-0"
                >
                  Request a Transparent Quote
                </a>
              </div>
            </div>
          </section>
        )}

        <OfferingsQuoteBand />

        {/* Consistent End Sections: Contact -> Footer */}
        <ContactSection preselectedService={detail.title} />
      </main>

      <Footer />
    </div>
  );
}
