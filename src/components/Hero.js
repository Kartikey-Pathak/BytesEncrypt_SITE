"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Activity02Icon,
  ArrowRight01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

const STACK_MARKS = [
  "WEB & API",
  "CLOUD IAM",
  "AI / LLM",
  "DEVSECOPS",
  "ISO 27001",
];

export default function Hero() {
  const router = useRouter();
  const [heroEmail, setHeroEmail] = useState("");

  const handleHeroEmailSubmit = (e) => {
    e.preventDefault();
    const query = heroEmail.trim()
      ? `/?email=${encodeURIComponent(heroEmail.trim())}#contact`
      : "/#contact";
    router.push(query);
  };

  return (
    <section className="relative overflow-hidden bg-white pt-10 sm:pt-16 pb-16 sm:pb-20">
      {/* Subtle Xerodays pastel ambient glows & tiny confetti accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 h-80 w-80 rounded-full bg-[#E6F7FF]/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[#ECEBFF]/70 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-14 left-12 h-2 w-2 rounded-full bg-amber-400"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-44 left-6 h-1.5 w-1.5 rounded-full bg-rose-400"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute bottom-32 right-12 h-2 w-2 rounded-full bg-[#0B4FF0]"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-28 right-1/3 h-1.5 w-1.5 rounded-full bg-cyan-400"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Hero Copy + Pill Email Bar */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] text-[#081C44] leading-[1.08]">
              Elevate Your
              <br />
              Cybersecurity
              <br />
              with Research-
              <br />
              Driven
              <br />
              Solutions.
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#5D687D] leading-relaxed max-w-lg">
              Get your penetration testing, threat-modeled software builds, and
              live-lab training done by BytesEncrypt practitioners. No false
              positives or theoretical vulnerabilities — just real proof and
              practical fixes.
            </p>

            {/* Exact Pill Email Input Bar matching Page 1 */}
            <form
              onSubmit={handleHeroEmailSubmit}
              className="mt-8 flex items-center max-w-md rounded-full bg-white border border-slate-100 shadow-[0_18px_45px_-12px_rgba(8,28,68,0.14)] p-1.5 pl-6"
            >
              <input
                type="email"
                value={heroEmail}
                onChange={(e) => setHeroEmail(e.target.value)}
                placeholder="E-mail Address"
                aria-label="Work email address"
                className="flex-1 min-w-0 bg-transparent text-sm text-[#081C44] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Continue with email"
                className="h-11 w-11 rounded-full bg-[#0B4FF0] hover:bg-[#083EC2] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-[0_8px_20px_-6px_rgba(11,79,240,0.6)]"
              >
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={17}
                  strokeWidth={2}
                />
              </button>
            </form>
          </div>

          {/* Right Visual Block matching Developer Code Screen + Floating White Cards */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] py-6">
              {/* Main Vertical Rounded Studio Card */}
              <div className="relative ml-auto w-[86%] sm:w-[84%] rounded-2xl overflow-hidden bg-[#0F172A] shadow-[0_28px_70px_-18px_rgba(8,28,68,0.28)] border border-slate-200/80">
                {/* Ambient light workspace header bar */}
                <div className="bg-[#1E293B] px-4 py-3 flex items-center justify-between border-b border-slate-700/80">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-300">
                    bytesencrypt // audit.ts
                  </span>
                </div>

                {/* High-clarity security code & verification panel */}
                <div className="p-5 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed text-slate-200 space-y-2.5 bg-gradient-to-br from-[#0F172A] via-[#13203B] to-[#081C44]">
                  <p className="text-sky-300">
                    const scope = [&quot;web&quot;, &quot;api&quot;, &quot;cloud&quot;, &quot;ai-rag&quot;];
                  </p>
                  <p className="text-slate-400">
                    // Manual exploit chaining beyond automated scans
                  </p>
                  <p>
                    <span className="text-emerald-300">await</span> verifyAccessControl({"{"}
                  </p>
                  <p className="pl-4 text-slate-300">
                    tenantIsolation: <span className="text-amber-300">true</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    replayableProof: <span className="text-amber-300">true</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    freeRetest: <span className="text-amber-300">true</span>,
                  </p>
                  <p>{"}"});</p>

                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-300">
                    <span>[ok] 0 critical gaps unpatched</span>
                    <HugeiconsIcon
                      icon={Shield01Icon}
                      size={15}
                      strokeWidth={1.8}
                    />
                  </div>
                </div>
              </div>

              {/* Top-Right Floating Pill Card ("Security Team" / "3 Divisions") */}
              <div className="absolute top-14 -right-1 sm:-right-4 rounded-xl bg-white px-4 py-3 shadow-[0_18px_40px_-10px_rgba(8,28,68,0.18)] border border-slate-100 z-20">
                <p className="text-[11px] font-semibold text-[#081C44] text-center mb-2">
                  Specialized Divisions
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="h-7 w-7 rounded-full bg-[#081C44] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    CS
                  </span>
                  <span className="h-7 w-7 -ml-2 rounded-full bg-sky-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    SD
                  </span>
                  <span className="h-7 w-7 -ml-2 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    TR
                  </span>
                  <span className="h-7 px-2.5 -ml-1 rounded-full bg-[#0B4FF0] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
                    22+
                  </span>
                </div>
              </div>

              {/* Hand-drawn teal squiggle connector arrow + Bottom-Left Floating Card */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 56"
                className="hidden sm:block absolute left-2 top-32 w-16 h-12 text-cyan-400 z-20"
                fill="none"
              >
                <path
                  d="M4 6 C14 2, 16 14, 10 22 C4 30, 18 34, 24 24 C30 14, 22 46, 54 44"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M47 38 L56 44 L48 50"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="absolute bottom-10 left-0 sm:left-2 rounded-xl bg-white px-4 py-3 shadow-[0_18px_40px_-10px_rgba(8,28,68,0.18)] border border-slate-100 flex items-center gap-3 z-20">
                <span className="h-10 w-10 rounded-lg bg-purple-100 text-purple-700 font-display text-sm font-bold flex items-center justify-center shrink-0">
                  03
                </span>
                <div>
                  <p className="text-xs font-bold text-[#081C44]">
                    Core Security Pillars
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-16 rounded-full bg-slate-200 overflow-hidden block">
                      <span className="block h-full w-4/5 rounded-full bg-purple-500" />
                    </span>
                    <HugeiconsIcon
                      icon={Activity02Icon}
                      size={13}
                      strokeWidth={2}
                      className="text-[#0B4FF0]"
                    />
                  </div>
                </div>
              </div>

              {/* Subtle Dotted Matrix bottom-right */}
              <div
                aria-hidden="true"
                className="hidden sm:grid grid-cols-6 gap-2 absolute -bottom-2 right-6 opacity-40"
              >
                {Array.from({ length: 18 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-1 w-1 rounded-full bg-slate-400"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Client / Coverage Bar directly matching Page 1 muted wordmarks */}
        <div className="mt-16 pt-8 border-t border-slate-100 text-center">
          <p className="text-xs text-[#5D687D] font-medium mb-6">
            Offensive cyber security, threat-modeled software builds, and
            live-lab training tailored for modern stacks.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-14 gap-y-4">
            {STACK_MARKS.map((mark) => (
              <span
                key={mark}
                className="font-display text-base sm:text-xl font-extrabold tracking-[0.14em] text-slate-300 select-none"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
