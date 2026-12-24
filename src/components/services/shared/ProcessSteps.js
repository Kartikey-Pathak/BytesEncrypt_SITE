"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import PastelHoverCard from "@/components/services/shared/PastelHoverCard";

const STEP_THEMES = ["slate", "teal", "lilac", "rose"];

const REVERSE_STAGGER_OFFSETS = [
  "lg:mt-24",
  "lg:mt-16",
  "lg:mt-8",
  "lg:mt-0",
];

export default function ProcessSteps({
  heading,
  description,
  steps = [],
  backHref,
  backLinkLabel,
}) {
  if (!steps.length) return null;

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              {heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              {description}
            </p>
          </div>

          {backHref && backLinkLabel && (
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FE5] hover:underline shrink-0"
            >
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                size={16}
                strokeWidth={1.75}
              />
              <span>{backLinkLabel}</span>
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {steps.map((step, idx) => (
            <div
              key={step.step}
              className={REVERSE_STAGGER_OFFSETS[idx] || "lg:mt-0"}
            >
              <PastelHoverCard
                theme={STEP_THEMES[idx % STEP_THEMES.length]}
                index={idx}
                className="p-6 sm:p-7"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
