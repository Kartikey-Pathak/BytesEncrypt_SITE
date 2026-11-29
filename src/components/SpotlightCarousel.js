"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  BadgeCheckIcon,
} from "@hugeicons/core-free-icons";

const PRACTICE_SPOTLIGHTS = [
  {
    division: "Offensive Security",
    service: "Penetration Testing",
    href: "/services/cyber-security#penetration-testing",
    quote:
      "We map your applications, APIs, and networks, then attack them the way a patient human stranger would—showing you every exploit chain step-by-step on screen.",
    author: "Penetration Testing Practice",
    subtitle: "Replayable Proof · Developer Fix Notes · Free Retest",
  },
  {
    division: "AI & LLM Defense",
    service: "AI Penetration Testing",
    href: "/services/cyber-security#ai-penetration-testing",
    quote:
      "An AI assistant with document and tool access is a new door into your business. We test prompt injection, tenant boundaries, RAG filters, and agent permissions first.",
    author: "AI Security Practice",
    subtitle: "OWASP Top 10 for LLM Applications",
  },
  {
    division: "Threat-Modeled Builds",
    service: "Secure Web Applications",
    href: "/services/software-development#secure-web-applications",
    quote:
      "Most software adds security in the final week. With BytesEncrypt, the people who break applications help design and build yours—with a pre-launch security test included.",
    author: "Software Engineering Practice",
    subtitle: "Full-Stack Product Delivery · Threat Modeled",
  },
  {
    division: "Hands-On Instruction",
    service: "Live Attack & Forensics Labs",
    href: "/services/training#cybersecurity-digital-forensics",
    quote:
      "Nobody learns security from static slides. Participants attack a controlled network, detect the intrusion, and investigate forensic evidence from both sides.",
    author: "BytesEncrypt Lab Training",
    subtitle: "Colleges · Developers · Corporate Teams",
  },
];

export default function SpotlightCarousel() {
  const [index, setIndex] = useState(0);
  const current = PRACTICE_SPOTLIGHTS[index];

  const handlePrev = () => {
    setIndex((prev) =>
      prev === 0 ? PRACTICE_SPOTLIGHTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setIndex((prev) =>
      prev === PRACTICE_SPOTLIGHTS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="industries"
      className="bg-white py-20 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-white shadow-[0_24px_65px_-15px_rgba(8,28,68,0.12)] border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual Workspace Panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-[#EEF4FF] via-[#E5EEFF] to-[#DBEAFE] p-8 flex flex-col justify-between min-h-[260px]">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-white text-[11px] font-semibold text-[#0B4FF0] shadow-xs">
                {current.division}
              </span>
              <span className="text-xs font-mono text-[#081C44]/60">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(PRACTICE_SPOTLIGHTS.length).padStart(2, "0")}
              </span>
            </div>

            <div className="my-6 rounded-xl bg-white/95 border border-white p-5 shadow-md">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0B4FF0]">
                Featured Scenario
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#081C44]">
                {current.service}
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-[#5D687D]">
                <HugeiconsIcon
                  icon={BadgeCheckIcon}
                  size={15}
                  strokeWidth={2}
                  className="text-emerald-600 shrink-0"
                />
                <span>{current.subtitle}</span>
              </div>
            </div>

            <Link
              href={current.href}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B4FF0] hover:text-[#083EC2] transition-colors w-fit"
            >
              <span>Inspect this engagement</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={2}
              />
            </Link>
          </div>

          {/* Right Quote & Navigation Arrows matching Page 2 Keith Morris Card */}
          <div className="md:col-span-7 bg-[#FAFCFF] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              {/* 5 Amber Accent Badges */}
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 mb-5"
              >
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <span
                    key={starIdx}
                    className="h-2.5 w-2.5 rounded-xs bg-amber-400 rotate-45 inline-block"
                  />
                ))}
              </div>

              <p className="text-sm sm:text-base italic text-[#081C44] leading-relaxed">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-sm sm:text-base font-bold text-[#081C44]">
                  {current.author}
                </p>
                <p className="text-xs text-[#5D687D] mt-0.5">
                  BytesEncrypt Practice Team
                </p>
                <span className="mt-2.5 block h-0.5 w-8 bg-[#0B4FF0] rounded-full" />
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous practice spotlight"
                  className="h-9 w-9 rounded-full bg-[#081C44] hover:bg-[#0B4FF0] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <HugeiconsIcon
                    icon={ArrowLeft01Icon}
                    size={15}
                    strokeWidth={2}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next practice spotlight"
                  className="h-9 w-9 rounded-full bg-[#081C44] hover:bg-[#0B4FF0] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={15}
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
