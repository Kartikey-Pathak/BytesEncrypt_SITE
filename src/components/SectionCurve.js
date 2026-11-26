export function SectionCurve({
  topColor = "#ffffff",
  bottomColor = "#0B0D12",
  direction = "left",
}) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-10 sm:h-14 md:h-16 ${
          direction === "right" ? "scale-x-[-1]" : ""
        }`}
      >
        <path
          d="M0,0 L1440,0 L1440,56 L300,56 C250,56 232,44 212,24 C192,4 172,0 120,0 L0,0 Z"
          fill={topColor}
        />
      </svg>
    </div>
  );
}

export function HeroBottomCurve() {
  return (
    <div
      className="relative w-full overflow-hidden leading-none select-none pointer-events-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        className="block w-full h-10 sm:h-14"
      >
        <path
          d="M0,68 L0,10 L140,10 C192,10 212,16 232,36 C252,56 272,62 322,62 L1440,62 L1440,68 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}
