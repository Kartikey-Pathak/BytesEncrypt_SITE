"use client";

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
        return (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectGroup(group.id)}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs sm:text-[13px] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE5] ${
              isActive
                ? "bg-[#EEF4FE] text-[#1F6FE5] border border-[#1F6FE5]/25"
                : "bg-white text-[#4A5A78] border border-[#E6ECF5] hover:text-[#0B2559] hover:border-[#1F6FE5]/30"
            }`}
          >
            <span>{group.label}</span>
            {typeof count === "number" && (
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded ${
                  isActive
                    ? "bg-white text-[#1F6FE5]"
                    : "bg-[#F5F8FD] text-[#4A5A78]"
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
