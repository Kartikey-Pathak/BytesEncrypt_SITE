"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMail01Icon,
  ArrowRight01Icon,
  CircleCheckIcon,
} from "@hugeicons/core-free-icons";
import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import SidebarNavItem from "@/components/services/shared/SidebarNavItem";
import StaggeredFeatureCards from "@/components/services/shared/StaggeredFeatureCards";
import ProcessSteps from "@/components/services/shared/ProcessSteps";
import CertificationsSection from "@/components/about/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ABOUT_DATA } from "@/data/aboutData";
import { PILLARS } from "@/data/services";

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
                  {PILLARS.map((pillar) => (
                    <SidebarNavItem
                      key={pillar.id}
                      label={pillar.title}
                      href={pillar.href}
                    />
                  ))}
                  <SidebarNavItem label="Contact Us" href="#contact" />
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

                {/* Practice Highlights + Photo */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                  <div className="md:col-span-6 space-y-3">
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

                  <div className="md:col-span-6">
                    <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54]">
                      <img
                        src={ABOUT_DATA.practicePhoto}
                        alt={ABOUT_DATA.practicePhotoAlt}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/approach-cyber.svg";
                        }}
                        className="w-full h-auto object-cover aspect-[4/3]"
                      />
                    </div>
                  </div>
                </div>

                {/* Blueprint Visual + Outcomes */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center pt-2">
                  <div className="md:col-span-6 order-2 md:order-1">
                    <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#0B0D12]">
                      <img
                        src={ABOUT_DATA.blueprintImage}
                        alt={ABOUT_DATA.blueprintImageAlt}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/approach-cyber.svg";
                        }}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-6 order-1 md:order-2 space-y-3">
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
              </div>
            </div>
          </div>
        </section>

        {/* Three Disciplines Grid */}
        <section className="bg-[#F5F8FD] py-16 sm:py-20 border-b border-[#E6ECF5]">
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
              {ABOUT_DATA.pillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-[#E6ECF5] bg-white p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#1F6FE5] mb-3">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#081C44] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#5D687D] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <Link
                    href={pillar.href}
                    className="mt-6 pt-4 border-t border-[#E6ECF5] inline-flex items-center justify-between text-xs font-semibold text-[#0B4FF0] hover:underline"
                  >
                    <span>{pillar.linkLabel}</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                    />
                  </Link>
                </article>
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.12)]">
                  <img
                    src={ABOUT_DATA.differenceSection.image}
                    alt={ABOUT_DATA.differenceSection.imageAlt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/about-practice.jpg";
                    }}
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                  {ABOUT_DATA.differenceSection.heading}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  {ABOUT_DATA.differenceSection.intro}
                </p>

                <ul className="mt-6 space-y-3.5">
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

        <CertificationsSection
          heading={ABOUT_DATA.certificationsSection.heading}
          intro={ABOUT_DATA.certificationsSection.intro}
          items={ABOUT_DATA.certificationsSection.items}
          footnote={ABOUT_DATA.certificationsSection.footnote}
        />

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
