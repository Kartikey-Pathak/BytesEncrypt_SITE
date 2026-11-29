"use client";

const COVERAGE_STATS = [
  { value: "11", label: "Cyber Security Services" },
  { value: "06", label: "Software Build Practices" },
  { value: "05", label: "Live-Lab Training Programs" },
  { value: "01", label: "Free Retest Included" },
];

export default function StatsBand() {
  return (
    <section className="bg-[#F8FAFC] border-y border-slate-100 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
          {COVERAGE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="py-5 lg:py-2 px-4 text-center flex flex-col items-center justify-center"
            >
              <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081C44]">
                {stat.value}
              </span>
              <span className="mt-1.5 text-xs sm:text-sm font-medium text-[#5D687D]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
