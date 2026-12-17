"use client";

import { useState } from "react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";

/**
 * /portfolio grid — pixel-matched to Figma copy file
 * gYK5c9EutcnptYVANkFr2B, Portfolio page frame 253:171, content
 * section node 258:531: white bg, py 80, filter tabs row (gap 8,
 * tab px 12 py 8, radius 8, 14px medium; active bg #ff672c white
 * text, inactive #45474d), 48px gap to a uniform 2-column grid
 * (column gap 24, row gap 48), cards 648x547 image area with the
 * Figma gradient background + centered 84px logo, subtitle-only
 * 24px title, description max-w 568. Fifth card sits alone left.
 * Tabs are working filters (category mapping by project slug).
 */
const FILTERS = [
  { id: "all", label: "All" },
  { id: "web-development", label: "Web Development" },
  { id: "ui-ux-design", label: "UI/UX Design" },
  { id: "digital-marketing", label: "Digital Marketing" },
  { id: "seo", label: "SEO" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

/* Category per project, from each project's service/link. Convergence
   (Organic Growth Strategy) sits under both SEO and Digital Marketing
   so no tab is empty. */
const PROJECT_CATEGORIES: Record<string, FilterId[]> = {
  contrastai: ["web-development"],
  kintsugi: ["web-development"],
  ollio: ["ui-ux-design"],
  coreos: ["web-development"],
  convergence: ["seo", "digital-marketing"],
};

export function PortfolioGrid() {
  const [active, setActive] = useState<FilterId>("all");
  const visible =
    active === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) =>
          (PROJECT_CATEGORIES[project.slug] ?? []).includes(active),
        );

  return (
    <div className="flex flex-col gap-[48px] w-full">
      <div
        role="tablist"
        aria-label="Portfolio categories"
        className="flex flex-wrap items-center gap-[8px]"
      >
        {FILTERS.map((filter) => {
          const selected = active === filter.id;
          return (
            <button
              key={filter.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActive(filter.id)}
              className={`px-[12px] py-[8px] rounded-[8px] text-[14px] font-medium leading-[1.5] tracking-[-0.028px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] ${
                selected
                  ? "bg-[#ff672c] text-white"
                  : "bg-transparent text-[#45474d] hover:text-[#121212]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[48px] w-full items-start">
        {visible.map((project) => (
          <PortfolioCard key={project.slug} project={project} variant="figma-page" />
        ))}
      </div>
    </div>
  );
}
