"use client";

import {
  CATEGORY_CARD_CONFIG,
  CYBER_CARD_THEMES,
} from "@/components/services/cyber-security/cyberCardThemes";

export default function ServiceFilters({
  groups,
  activeGroup,
  onSelectGroup,
  counts,
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter cyber security services by category"
      className="flex flex-wrap items-center gap-2"
    >
      {groups.map((group) => {
        const isActive = activeGroup === group.id;
        const count = counts?.[group.id];
        const themeKey =
          CATEGORY_CARD_CONFIG[group.id]?.theme || "sky";
        const palette =
          CYBER_CARD_THEMES[themeKey] || CYBER_CARD_THEMES.sky;

        return (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectGroup(group.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE5] ${
              isActive
                ? `bg-gradient-to-r ${palette.hoverGrad} text-white border-transparent shadow-sm`
                : `${palette.cardClass} text-[#081C44]`
            }`}
          >
            <span>{group.label}</span>
            {typeof count === "number" && (
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded font-semibold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : `bg-white/80 ${palette.categoryClass}`
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
