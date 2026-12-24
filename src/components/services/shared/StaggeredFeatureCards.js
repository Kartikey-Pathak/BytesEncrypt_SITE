"use client";

import PastelHoverCard from "@/components/services/shared/PastelHoverCard";

const STAGGER_THEMES = ["indigo", "sky", "mint", "peach"];

const ICON_VARIANTS = [
  // 01 — Four-point precision star / diamond
  function PrecisionMark({ className }) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M24 4L28.8 19.2L44 24L28.8 28.8L24 44L19.2 28.8L4 24L19.2 19.2L24 4Z"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="3.5" fill="currentColor" />
      </svg>
    );
  },
  // 02 — Radial asterisk / multi-vector
  function MultiVectorMark({ className }) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M24 6V42M8.4 15L39.6 33M39.6 15L8.4 33"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    );
  },
  // 03 — Shielded rosette / defense seal
  function DefenseSealMark({ className }) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M24 5L29.2 9.2L35.8 8.4L38 14.7L43.6 18.2L41.8 24.5L44.2 30.6L38.8 34.4L36.9 40.7L30.3 40.2L24 44L17.7 40.2L11.1 40.7L9.2 34.4L3.8 30.6L6.2 24.5L4.4 18.2L10 14.7L12.2 8.4L18.8 9.2L24 5Z"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  },
  // 04 — Tilted architectural frame
  function ArchitecturalFrameMark({ className }) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <rect
          x="11"
          y="11"
          width="26"
          height="26"
          rx="6"
          transform="rotate(18 24 24)"
          stroke="currentColor"
          strokeWidth="4.2"
        />
      </svg>
    );
  },
];

const STAGGER_OFFSETS = [
  "lg:mt-0",
  "lg:mt-10",
  "lg:mt-20",
  "lg:mt-28",
];

export default function StaggeredFeatureCards({
  heading,
  intro,
  items = [],
}) {
  if (!items.length) return null;

  const renderCard = (item, idx) => {
    const IconComponent = ICON_VARIANTS[idx % ICON_VARIANTS.length];
    const numberLabel = String(idx + 1).padStart(2, "0");

    return (
      <PastelHoverCard
        key={item.title}
        theme={STAGGER_THEMES[idx % STAGGER_THEMES.length]}
        index={idx}
        className="p-6 sm:p-7"
      >
        {(palette) => (
          <>
            <div className="flex items-start justify-between gap-4">
              <span
                className={`font-mono text-xs font-semibold tracking-wider ${palette.categoryClass} group-hover:text-white transition-colors duration-300`}
              >
                {numberLabel}
              </span>
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#081C44]/10 ${palette.categoryClass} group-hover:bg-white/20 group-hover:border-white/20 group-hover:text-white transition-colors duration-300`}
              >
                <IconComponent className="h-7 w-7" />
              </span>
            </div>

            <h3 className="mt-6 font-display text-lg font-bold text-[#081C44] group-hover:text-white leading-snug transition-colors duration-300">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm text-[#435066] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
              {item.description}
            </p>
          </>
        )}
      </PastelHoverCard>
    );
  };

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header: Bold Heading Left + Intro Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              {heading}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="text-sm sm:text-base text-[#5D687D] leading-relaxed">
              {intro}
            </p>
          </div>
        </div>

        {/* Staggered 4-Column Layout on Desktop, 2-Col on Tablet, 1-Col on Mobile */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {items.slice(0, 4).map((item, idx) => (
            <div key={item.title} className={STAGGER_OFFSETS[idx]}>
              {renderCard(item, idx)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
