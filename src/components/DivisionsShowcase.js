"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Book02Icon,
  CloudServerIcon,
  Shield01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { PILLARS } from "@/data/services";

const FEATURED_CARDS = [
  {
    id: "cyber-offensive",
    title: "VAPT & Red Teaming",
    description:
      "Manual penetration testing, red team simulations, and AI penetration testing with replayable proof.",
    href: "/services/cyber-security",
    icon: Shield01Icon,
    highlighted: false,
  },
  {
    id: "cyber-cloud",
    title: "Cloud & Compliance",
    description:
      "AWS, Azure & GCP hardening, ISO 27001 readiness, vCISO guidance, and staff phishing simulations.",
    href: "/services/cyber-security#cloud-security",
    icon: CloudServerIcon,
    highlighted: false,
  },
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Threat-modeled web apps, mobile apps, APIs, LLM systems, and automated DevSecOps pipelines.",
    href: "/services/software-development",
    icon: SourceCodeIcon,
    highlighted: true,
  },
  {
    id: "training",
    title: "Live-Lab Training",
    description:
      "Hands-on digital forensics, ethical hacking bootcamps, secure SDLC coding, and AI workshops.",
    href: "/services/training",
    icon: Book02Icon,
    highlighted: false,
  },
];

export default function DivisionsShowcase() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-[#F8FAFF] to-white py-20 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#081C44]">
            Services Designed to Fortify Your Security
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5D687D]">
            Click any division below to open its full service route, stories,
            and deliverables.
          </p>
        </div>

        {/* 4-Card Row matching Xerodays Page 1 with Center-Right Highlighted Cobalt Blue Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {FEATURED_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className={`group rounded-xl p-7 flex flex-col justify-between transition-all duration-200 ${
                card.highlighted
                  ? "bg-gradient-to-br from-[#1261FF] to-[#0038C8] text-white shadow-[0_24px_50px_-12px_rgba(11,79,240,0.45)] hover:-translate-y-1"
                  : "bg-white text-[#081C44] border border-slate-100 shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0]/35 hover:-translate-y-1"
              }`}
            >
              <div>
                <div
                  className={`h-11 w-11 rounded-lg flex items-center justify-center mb-6 ${
                    card.highlighted
                      ? "bg-white/15 text-white"
                      : "bg-[#F0F5FF] text-[#0B4FF0]"
                  }`}
                >
                  <HugeiconsIcon
                    icon={card.icon}
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>

                <h3
                  className={`font-display text-lg font-bold ${
                    card.highlighted
                      ? "text-white"
                      : "text-[#081C44] group-hover:text-[#0B4FF0] transition-colors"
                  }`}
                >
                  {card.title}
                </h3>

                <p
                  className={`mt-3 text-xs sm:text-[13px] leading-relaxed ${
                    card.highlighted ? "text-blue-100" : "text-[#5D687D]"
                  }`}
                >
                  {card.description}
                </p>
              </div>

              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                  card.highlighted
                    ? "border-white/20 text-white"
                    : "border-slate-100 text-[#0B4FF0]"
                }`}
              >
                <span>Open Route</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  strokeWidth={2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Direct Route Bar for all 3 Divisions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-semibold text-[#081C44] hover:border-[#0B4FF0] hover:text-[#0B4FF0] transition-colors"
            >
              <span className="font-mono text-[11px] text-[#0B4FF0]">
                {pillar.number}
              </span>
              <span>All {pillar.label} Services</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={13}
                strokeWidth={2}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
