"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CpuIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
} from "@hugeicons/core-free-icons";
import PastelHoverCard from "@/components/services/shared/PastelHoverCard";
import { CYBER_CARD_THEMES } from "@/components/services/cyber-security/cyberCardThemes";

const OFFERING_PILLARS = [
  {
    title: "Cyber Defense",
    subtitle: "Secure. Protect. Defend.",
    href: "/services/cyber-security",
    icon: ShieldCheckIcon,
    theme: "indigo",
  },
  {
    title: "Digital Engineering",
    subtitle: "Build. Innovate. Transform.",
    href: "/software-development",
    icon: CpuIcon,
    theme: "sky",
  },
  {
    title: "Cyber Academy",
    subtitle: "Learn. Practice. Excel.",
    href: "/training",
    icon: GraduationCapIcon,
    theme: "peach",
  },
];

const MOTTO_WORDS = [
  { label: "IDENTIFY.", theme: "indigo" },
  { label: "PROTECT.", theme: "sky" },
  { label: "STRENGTHEN.", theme: "peach" },
];

export default function OfferingsQuoteBand() {
  return (
    <section className="bg-white border-t border-[#E6ECF5] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OFFERING_PILLARS.map((item, idx) => (
            <Link key={item.title} href={item.href} className="block h-full">
              <PastelHoverCard theme={item.theme} index={idx} className="p-6 h-full">
                {(palette) => (
                  <div className="flex flex-col items-start">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 border border-black/5 shadow-xs transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/25 group-hover:text-white ${palette.categoryClass}`}
                    >
                      <HugeiconsIcon
                        icon={item.icon}
                        size={20}
                        strokeWidth={1.75}
                      />
                    </span>
                    <h3 className="mt-4 font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-medium transition-colors duration-300 group-hover:text-white/90 ${palette.categoryClass}`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                )}
              </PastelHoverCard>
            </Link>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#E6ECF5] flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {MOTTO_WORDS.map(({ label, theme }) => {
            const palette =
              CYBER_CARD_THEMES[theme] || CYBER_CARD_THEMES.indigo;
            return (
              <span
                key={label}
                className={`font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] rounded-full border px-4 py-1.5 shadow-[0_8px_22px_-10px_rgba(15,23,42,0.18)] select-none ${palette.cardClass} ${palette.categoryClass}`}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
