"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { CONTRAST_INDUSTRIES } from "@/data/services";
import { SectionCurve } from "./SectionCurve";

gsap.registerPlugin(ScrollTrigger);

export default function ContrastBand() {
  const bandRef = useRef(null);

  useEffect(() => {
    if (!bandRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contrast-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: bandRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, bandRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={bandRef} className="w-full bg-white">
      {/* Clean top bridge strip matching reference screenshot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-700">
        <span>Prefer to talk first?</span>
        <a
          href="#contact"
          className="font-medium text-indigo-600 underline decoration-indigo-500/60 underline-offset-4 hover:text-indigo-700 transition-colors"
        >
          contact@bytesencrypt.com
        </a>
      </div>

      <SectionCurve topColor="#ffffff" bottomColor="#0B0D12" direction="left" />

      <div className="bg-[#0B0D12] text-white pt-8 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 mb-3">
              Industries &amp; Teams
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-tight text-white">
              Built for real threat surfaces
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
              We tailor testing, software architecture, and training to your stack.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CONTRAST_INDUSTRIES.map((item) => (
              <a
                key={item.id}
                href="#services"
                className="contrast-card group relative rounded-2xl border border-white/10 bg-[#12151F]/90 backdrop-blur-md p-6 min-h-[225px] flex flex-col justify-between overflow-hidden hover:border-indigo-400/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">
                    {item.tag}
                  </span>
                  <span className="text-slate-400 group-hover:text-white transition-colors">
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={16}
                      strokeWidth={1.8}
                    />
                  </span>
                </div>

                <div className="mt-8 space-y-2">
                  <h3 className="text-sm font-medium text-indigo-300">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <SectionCurve topColor="#0B0D12" bottomColor="#ffffff" direction="right" />
    </section>
  );
}
