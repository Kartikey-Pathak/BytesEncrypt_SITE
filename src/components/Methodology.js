"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  EyeIcon,
  Target02Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

const STAGES = [
  {
    step: "01",
    icon: EyeIcon,
    title: "Threat model & attack surface mapping",
    caption: "Before touching a keyboard, we map what matters most.",
    detail:
      "Every project starts with a threat model, not just a feature list. We trace how data enters your apps, APIs, cloud setup, and AI tools to pinpoint where an attacker would look first.",
  },
  {
    step: "02",
    icon: Target02Icon,
    title: "Human exploitation beyond green scans",
    caption: "Chaining logic flaws automated scanners miss.",
    detail:
      "Automated tools report surface checks. We test with a patient attacker's judgment—chaining forgotten staging logins, role assumptions, prompt injections, and quiet lateral movement.",
  },
  {
    step: "03",
    icon: Shield01Icon,
    title: "Replayable proof & developer-ready fixes",
    caption: "Short prioritized action instead of a 400-page PDF.",
    detail:
      "You get replayable steps, business-impact context, line-level pull-request fixes, and one free retest—so security works on a normal Tuesday, not just on audit day.",
  },
];

export default function Methodology() {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef(null);
  const progressRef = useRef(null);

  // Auto-cycle smoothly every 5s so the animated box feels alive
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  // Animate panel transition & progress bar with GSAP
  useEffect(() => {
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }

    if (progressRef.current) {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 5.2,
          ease: "none",
          transformOrigin: "left center",
        }
      );
    }
  }, [activeIndex]);

  const current = STAGES[activeIndex];

  return (
    <section
      id="approach"
      className="bg-[#F6F8FC] border-y border-slate-200/70 py-16 sm:py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600 mb-3">
            How Bytes Encrypt Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-950 leading-tight">
            Built by people who break things, for teams who ship them.
          </h2>
        </div>

        {/* Clean GSAP-animated glass workflow box */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,23,42,0.12)]">
          {/* Subtle animated grid backdrop inside the box */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.4] bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:44px_44px]"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left stage tabs */}
            <div className="lg:col-span-5 p-4 sm:p-6 bg-white/80 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-slate-200/70 space-y-2">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                      isActive
                        ? "bg-[#0B0D12] text-white shadow-sm"
                        : "hover:bg-slate-100/80 text-slate-700"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs pt-0.5 ${
                        isActive ? "text-indigo-300" : "text-slate-400"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{stage.title}</p>
                      <p
                        className={`text-xs mt-1 ${
                          isActive ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {stage.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right glass stage view */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-white/90 via-[#F8F9FE]/90 to-indigo-50/60 backdrop-blur-md">
              <div ref={panelRef} className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-white border border-slate-200/80 text-indigo-600 flex items-center justify-center shadow-xs">
                  <HugeiconsIcon
                    icon={current.icon}
                    size={22}
                    strokeWidth={1.6}
                  />
                </div>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600">
                  Stage {current.step}
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {current.detail}
                </p>
              </div>

              <div className="mt-8 pt-4">
                <div className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    ref={progressRef}
                    className="h-full w-full bg-indigo-600 rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
