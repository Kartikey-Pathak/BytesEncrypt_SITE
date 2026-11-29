"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { CONTRAST_INDUSTRIES } from "@/data/services";

const INDUSTRY_ROUTES = {
  saas: "/services/software-development",
  retail: "/services/cyber-security",
  cloud: "/services/cyber-security",
  enterprise: "/services/training",
};

export function GlobalIndustries() {
  return (
    <section
      id="industries"
      className="bg-[#070B14] border-b border-white/10 py-20 sm:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-cyan-400 mb-3">
            Tailored Across Environments
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] text-white leading-tight">
            Your industry is unique. So is our approach.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            Every stack carries different failure modes—from multi-tenant SaaS
            and AI agents to retail storefronts, cloud foundations, and campus
            learning environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTRAST_INDUSTRIES.map((sector, idx) => {
            const routeHref = INDUSTRY_ROUTES[sector.id] || "/services/cyber-security";
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={sector.id}
                href={routeHref}
                className="group rounded-2xl border border-slate-800/90 bg-[#0B1120]/75 p-6 sm:p-8 flex flex-col justify-between transition-all hover:border-cyan-400/50 hover:bg-[#0D1527]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-400/10 text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300">
                      {sector.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {sector.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {sector.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-cyan-300">
                  <span>View recommended division</span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={15}
                    strokeWidth={1.8}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default GlobalIndustries;
