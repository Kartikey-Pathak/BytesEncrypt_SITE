"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  BadgeCheckIcon,
  Shield01Icon,
  Target01Icon,
} from "@hugeicons/core-free-icons";

export default function ApproachSection() {
  return (
    <section
      id="approach"
      className="bg-white py-20 sm:py-28 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium italic text-[#0B4FF0] mb-2">
              Together, We Conquer
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-tight">
              Identify &amp; Eliminate Risks
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              Navigating today&apos;s threat landscape takes more than automated
              scans. From application penetration testing and threat-modeled
              software engineering to cloud hardening and team drills, we help
              you catch real attack paths before anyone else can.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#F0F5FF] text-[#0B4FF0] flex items-center justify-center shrink-0">
                  <HugeiconsIcon
                    icon={Analytics01Icon}
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                    Risk Management
                  </h3>
                  <p className="mt-1 text-sm text-[#5D687D] leading-relaxed">
                    We proactively uncover chained vulnerabilities across web
                    apps, APIs, cloud permissions, and AI agents with clear
                    business-impact priorities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#F0F5FF] text-[#0B4FF0] flex items-center justify-center shrink-0">
                  <HugeiconsIcon
                    icon={Target01Icon}
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                    Developer &amp; Business-Centric
                  </h3>
                  <p className="mt-1 text-sm text-[#5D687D] leading-relaxed">
                    We work closely with your engineers, delivering line-level
                    fixes they can paste into pull requests plus one free
                    retest once patched.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Circular Showcase matching Page 1-2 */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Top-Right Blue X geometric mark */}
              <span
                aria-hidden="true"
                className="absolute top-6 right-8 font-display text-2xl font-black text-[#0B4FF0] select-none"
              >
                ×
              </span>

              {/* Outer Circular Orange + Deep Navy Accent Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border-[5px] border-transparent border-t-[#FF8A3D] border-l-[#FF8A3D] -rotate-12"
              />
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border-[6px] border-transparent border-b-[#081C44] border-r-[#081C44] rotate-12"
              />

              {/* Circular Content Visual */}
              <div className="relative w-[82%] h-[82%] rounded-full overflow-hidden bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] shadow-inner border-4 border-white flex items-center justify-center p-6">
                <div className="w-full rounded-xl bg-[#081C44] text-white p-4 sm:p-5 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-[11px] font-mono text-sky-300">
                      THREAT VALIDATION
                    </span>
                    <HugeiconsIcon
                      icon={Shield01Icon}
                      size={16}
                      strokeWidth={1.8}
                      className="text-emerald-400"
                    />
                  </div>
                  {[
                    "Auth & Access Control Trace",
                    "API & Business Logic Paths",
                    "Cloud IAM & Bucket Exposure",
                    "RAG & Prompt Boundary Checks",
                  ].map((check) => (
                    <div
                      key={check}
                      className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-200"
                    >
                      <HugeiconsIcon
                        icon={BadgeCheckIcon}
                        size={14}
                        strokeWidth={2}
                        className="text-emerald-400 shrink-0"
                      />
                      <span className="truncate">{check}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dotted Matrix Accent Bottom-Left */}
              <div
                aria-hidden="true"
                className="hidden sm:grid grid-cols-5 gap-2 absolute bottom-4 left-2 opacity-40"
              >
                {Array.from({ length: 20 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-1 w-1 rounded-full bg-slate-500"
                  />
                ))}
              </div>

              {/* Floating White Goal Card Bottom-Left */}
              <div className="absolute bottom-8 left-2 sm:left-4 rounded-xl bg-white px-4 py-3 shadow-[0_18px_45px_-10px_rgba(8,28,68,0.2)] border border-slate-100 flex items-center gap-3 z-20">
                <span className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <HugeiconsIcon
                    icon={Analytics01Icon}
                    size={19}
                    strokeWidth={2}
                  />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold text-[#081C44] leading-none">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] text-[#5D687D]">
                    Replayable Proof
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
