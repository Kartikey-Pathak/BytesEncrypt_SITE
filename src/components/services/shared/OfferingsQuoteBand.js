import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CpuIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
} from "@hugeicons/core-free-icons";

const OFFERING_PILLARS = [
  {
    title: "Cyber Defense",
    subtitle: "Secure. Protect. Defend.",
    href: "/services/cyber-security",
    icon: ShieldCheckIcon,
  },
  {
    title: "Digital Engineering",
    subtitle: "Build. Innovate. Transform.",
    href: "/software-development",
    icon: CpuIcon,
  },
  {
    title: "Cyber Academy",
    subtitle: "Learn. Practice. Excel.",
    href: "/training",
    icon: GraduationCapIcon,
  },
];

export default function OfferingsQuoteBand() {
  return (
    <section className="bg-white border-t border-[#E6ECF5] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OFFERING_PILLARS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col items-start rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] p-6 hover:border-[#0B4FF0]/45 hover:bg-white hover:shadow-[0_14px_35px_-15px_rgba(11,79,240,0.16)] transition-all duration-300"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FE] text-[#0B4FF0] group-hover:bg-[#0B4FF0] group-hover:text-white transition-colors duration-300">
                <HugeiconsIcon
                  icon={item.icon}
                  size={20}
                  strokeWidth={1.75}
                />
              </span>
              <h3 className="mt-4 font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-[#0B4FF0] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#5D687D]">
                {item.subtitle}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#E6ECF5] text-center">
          <p className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-[#0B4FF0]">
            IDENTIFY. PROTECT. STRENGTHEN.
          </p>
        </div>
      </div>
    </section>
  );
}
