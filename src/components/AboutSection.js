"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

const PROGRESS_ITEMS = [
  {
    label: "Offensive Cyber Security (VAPT, Red Team & Cloud)",
    badge: "11 Offerings",
    widthClass: "w-[88%]",
  },
  {
    label: "Threat-Modeled Software Development & DevSecOps",
    badge: "06 Practices",
    widthClass: "w-[80%]",
  },
  {
    label: "Hands-On Live-Lab & Forensics Training",
    badge: "05 Programs",
    widthClass: "w-[92%]",
  },
];

const CHART_BARS = [
  { label: "Web", heightClass: "h-10" },
  { label: "API", heightClass: "h-12" },
  { label: "Cloud", heightClass: "h-11" },
  { label: "AI", heightClass: "h-14" },
  { label: "Labs", heightClass: "h-9" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white pb-20 sm:pb-28 pt-6 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Circular Team Visual + Floating Warm Chart Card matching Page 2 */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Cyan Zigzag SVG Accent Top-Right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 64 16"
                className="absolute top-10 right-8 w-14 h-4 text-cyan-400"
                fill="none"
              >
                <path
                  d="M2 12 L12 4 L22 12 L32 4 L42 12 L52 4 L62 12"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Right-side Orange Semi-Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border-[14px] border-transparent border-r-[#FF9A4D] border-b-[#FF9A4D]/75 rotate-12"
              />

              {/* Inner Circular Practitioner Hub Visual */}
              <div className="relative w-[82%] h-[82%] rounded-full overflow-hidden bg-gradient-to-br from-[#EEF4FF] via-[#E2ECFF] to-[#D4E2FF] border-4 border-white shadow-inner flex flex-col items-center justify-center p-8 text-center">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B4FF0] mb-2">
                  United Practice
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#081C44] leading-snug">
                  Break. Build. Train.
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#5D687D] max-w-[240px] leading-relaxed">
                  Offensive testers collaborate directly with engineers and
                  trainers under one team.
                </p>
              </div>

              {/* Floating Warm Chart Card Bottom-Left matching Page 2 */}
              <div className="absolute bottom-8 left-0 sm:left-2 rounded-2xl bg-white p-4 shadow-[0_20px_50px_-12px_rgba(8,28,68,0.22)] border border-slate-100 w-48 z-20">
                <p className="font-display text-lg font-extrabold text-[#081C44] leading-none">
                  03 Pillars
                </p>
                <p className="mt-1 text-[11px] text-[#5D687D]">
                  Integrated Lifecycle
                </p>

                <div className="mt-4 flex items-end justify-between gap-2 h-16 px-1">
                  {CHART_BARS.map((bar) => (
                    <div
                      key={bar.label}
                      className="flex flex-col items-center gap-1"
                    >
                      <span
                        className={`w-3 rounded-full bg-gradient-to-t from-[#FF7A45] to-[#FFB076] block ${bar.heightClass}`}
                      />
                      <span className="text-[9px] text-slate-400">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative + Progress Bars matching Page 2 */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4FF0] mb-2.5">
              What We&apos;re About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-tight">
              Delivering Excellence,
              <br />
              Exceeding Expectations
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              BytesEncrypt was built around a practical conviction: security
              works best when offensive testers, software builders, and lab
              instructors work together instead of handing teams dense PDFs.
            </p>

            {/* 3 Blue Progress Bars with Blue Pill Badges */}
            <div className="mt-8 space-y-6">
              {PROGRESS_ITEMS.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs sm:text-sm font-semibold text-[#081C44]">
                      {item.label}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#0B4FF0] text-white text-[10px] font-bold shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-[#0B4FF0] ${item.widthClass}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/services/cyber-security"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0B4FF0] hover:text-[#083EC2] transition-colors"
              >
                <span>Explore Full Capabilities</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={15}
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
