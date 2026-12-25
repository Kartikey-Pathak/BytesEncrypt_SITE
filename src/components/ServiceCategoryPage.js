"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Book02Icon,
  Shield01Icon,
  SmileIcon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { CYBER_GROUPS, PILLARS, SERVICES } from "@/data/services";
import Footer from "./Footer";
import IconBadge from "./IconBadge";
import Navbar from "./Navbar";

const THEME_BY_PILLAR = {
  cybersecurity: {
    icon: Shield01Icon,
    accentText: "text-[#0B4FF0]",
    badge: "bg-[#EFF4FF] text-[#0B4FF0] border-[#0B4FF0]/20",
    iconBox: "bg-[#EFF4FF] text-[#0B4FF0]",
    primaryBtn:
      "bg-[#0B4FF0] text-white hover:bg-[#083EC2] shadow-[0_14px_30px_-10px_rgba(11,79,240,0.55)]",
    pillActive: "bg-[#0B4FF0] text-white border-[#0B4FF0]",
    check: "text-[#0B4FF0]",
  },
  development: {
    icon: SourceCodeIcon,
    accentText: "text-[#0B4FF0]",
    badge: "bg-[#EFF4FF] text-[#0B4FF0] border-[#0B4FF0]/20",
    iconBox: "bg-[#EFF4FF] text-[#0B4FF0]",
    primaryBtn:
      "bg-[#0B4FF0] text-white hover:bg-[#083EC2] shadow-[0_14px_30px_-10px_rgba(11,79,240,0.55)]",
    pillActive: "bg-[#0B4FF0] text-white border-[#0B4FF0]",
    check: "text-[#0B4FF0]",
  },
  training: {
    icon: Book02Icon,
    accentText: "text-[#059669]",
    badge: "bg-[#ECFDF5] text-[#059669] border-[#059669]/20",
    iconBox: "bg-[#ECFDF5] text-[#059669]",
    primaryBtn:
      "bg-[#0B4FF0] text-white hover:bg-[#083EC2] shadow-[0_14px_30px_-10px_rgba(11,79,240,0.55)]",
    pillActive: "bg-[#0B4FF0] text-white border-[#0B4FF0]",
    check: "text-[#059669]",
  },
};

export default function ServiceCategoryPage({ pillarId }) {
  const pillar = PILLARS.find((item) => item.id === pillarId) || PILLARS[0];
  const theme = THEME_BY_PILLAR[pillar.id] || THEME_BY_PILLAR.cybersecurity;
  const pillarServices = SERVICES.filter((item) => item.pillar === pillar.id);
  const hasGroupFilter = pillar.id === "cybersecurity";
  const [activeGroup, setActiveGroup] = useState("all");

  const visibleServices =
    hasGroupFilter && activeGroup !== "all"
      ? pillarServices.filter((item) => item.group === activeGroup)
      : pillarServices;

  const otherPillars = PILLARS.filter((item) => item.id !== pillar.id);
  const defaultQuoteService = pillarServices[0]?.title || "";

  return (
    <div className="min-h-screen bg-white text-[#081C44] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] to-white border-b border-slate-100 pt-10 sm:pt-14 pb-14 sm:pb-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D687D] mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[#081C44] hover:text-[#0B4FF0] transition-colors"
              >
                <HugeiconsIcon
                  icon={ArrowLeft01Icon}
                  size={14}
                  strokeWidth={2}
                />
                <span>Home</span>
              </Link>
              <span className="text-slate-300">/</span>
              <span>Services</span>
              <span className="text-slate-300">/</span>
              <span className={`font-semibold ${theme.accentText}`}>
                {pillar.label}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-8">
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold mb-5 ${theme.badge}`}
                >
                  <HugeiconsIcon icon={theme.icon} size={15} strokeWidth={2} />
                  <span>
                    {pillar.number} · {pillar.label}
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.03em] text-[#081C44] leading-[1.08]">
                  {pillar.title}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-[#5D687D] leading-relaxed max-w-2xl">
                  {pillar.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={
                      defaultQuoteService
                        ? `/?service=${encodeURIComponent(defaultQuoteService)}#contact`
                        : "/#contact"
                    }
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-colors ${theme.primaryBtn}`}
                  >
                    <span>Request {pillar.label} Quote</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={15}
                      strokeWidth={2}
                    />
                  </Link>

                  <a
                    href="#offerings"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] border border-slate-200 bg-white text-[#081C44] hover:border-[#0B4FF0] hover:text-[#0B4FF0] transition-colors"
                  >
                    <span>View {pillarServices.length} Services</span>
                  </a>
                </div>
              </div>

              {/* Division Switcher Card */}
              <div className="lg:col-span-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_18px_45px_-14px_rgba(8,28,68,0.12)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5D687D] mb-3">
                  Service Divisions
                </p>
                <div className="space-y-2">
                  {PILLARS.map((item) => {
                    const isActive = item.id === pillar.id;
                    const count = SERVICES.filter(
                      (s) => s.pillar === item.id
                    ).length;

                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm transition-colors ${isActive
                          ? "border-[#0B4FF0] bg-[#EFF4FF] text-[#0B4FF0] font-bold"
                          : "border-slate-100 bg-[#FAFCFF] text-[#081C44] hover:border-[#0B4FF0]/40"
                          }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="text-xs font-mono opacity-75">
                            {item.number}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span className="text-xs font-mono opacity-80">
                          {count}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Service Offerings */}
        <section id="offerings" className="py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B4FF0] mb-2">
                  {pillar.label} Capabilities
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] text-[#081C44]">
                  {visibleServices.length} specialized{" "}
                  {visibleServices.length === 1 ? "engagement" : "engagements"}
                </h2>
              </div>

              {hasGroupFilter ? (
                <div
                  role="tablist"
                  aria-label="Filter cyber security engagements"
                  className="flex flex-wrap gap-2"
                >
                  {CYBER_GROUPS.map((group) => {
                    const active = activeGroup === group.id;
                    const count =
                      group.id === "all"
                        ? pillarServices.length
                        : pillarServices.filter((s) => s.group === group.id)
                          .length;

                    return (
                      <button
                        key={group.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveGroup(group.id)}
                        className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${active
                          ? theme.pillActive
                          : "border-slate-200 bg-white text-[#5D687D] hover:border-[#0B4FF0] hover:text-[#0B4FF0]"
                          }`}
                      >
                        {group.label} ({count})
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="space-y-6">
              {visibleServices.map((service, idx) => {
                const indexLabel = String(idx + 1).padStart(2, "0");

                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className="scroll-mt-28 rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_14px_45px_-16px_rgba(8,28,68,0.1)] hover:border-[#0B4FF0]/30 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${theme.iconBox}`}
                        >
                          <IconBadge name={service.icon} size={22} />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono text-slate-400">
                              {indexLabel}
                            </span>
                            {service.groupLabel ? (
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${theme.badge}`}
                              >
                                {service.groupLabel}
                              </span>
                            ) : null}
                          </div>
                          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#081C44]">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <Link
                        href={`/?service=${encodeURIComponent(service.title)}#contact`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 bg-[#FAFCFF] text-xs font-bold text-[#081C44] hover:border-[#0B4FF0] hover:bg-[#0B4FF0] hover:text-white transition-colors w-fit shrink-0"
                      >
                        <span>Scope This Engagement</span>
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={14}
                          strokeWidth={2}
                        />
                      </Link>
                    </div>

                    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                      <div className="lg:col-span-6 space-y-3">
                        <p
                          className={`text-sm sm:text-base font-semibold ${theme.accentText}`}
                        >
                          {service.tagline}
                        </p>
                        <p className="text-sm sm:text-[15px] text-[#5D687D] leading-relaxed">
                          {service.story}
                        </p>
                      </div>

                      <div className="lg:col-span-6">
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#081C44] mb-3">
                          Key Deliverables &amp; Focus Areas
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFF] px-3.5 py-3 text-sm text-[#081C44]"
                            >
                              <span className="inline-flex h-7 w-7 rounded-full bg-[#EEF4FE] border border-[#C9E0FC] text-[#0B4FF0] items-center justify-center shrink-0">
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
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom Blue CTA Banner matching Page 3 */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl bg-gradient-to-r from-[#1160FF] via-[#0B4FF0] to-[#003CC9] text-white p-8 sm:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100 mb-2">
                  Start a Conversation
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Ready to scope {pillar.label.toLowerCase()} for your team?
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-blue-100 leading-relaxed">
                  Share your architecture, timeline, or compliance goals and we
                  will tailor an engagement plan with clear deliverables.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                <Link
                  href={
                    defaultQuoteService
                      ? `/?service=${encodeURIComponent(defaultQuoteService)}#contact`
                      : "/#contact"
                  }
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#0B4FF0] text-xs font-bold uppercase tracking-[0.14em] hover:bg-blue-50 transition-colors"
                >
                  <span>Get a Quote</span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={15}
                    strokeWidth={2}
                  />
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  {otherPillars.map((other) => (
                    <Link
                      key={other.id}
                      href={other.href}
                      className="text-xs font-semibold text-white/90 hover:text-white px-3 py-1.5 rounded-full border border-white/30 transition-colors"
                    >
                      {other.label} →
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
