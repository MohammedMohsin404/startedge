"use client";

import { useMemo, useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";

export function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <div className="flex flex-col items-center gap-[48px] md:gap-[80px] w-full">
      <div
        role="group"
        aria-label="Filter projects by discipline"
        className="flex flex-wrap items-center justify-center gap-[8px] bg-white border border-[#f2f2f2] rounded-[12px] p-[4px]"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-[16px] py-[10px] rounded-[8px] text-[14px] font-medium leading-[1.5] tracking-[-0.028px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] ${
                active
                  ? "bg-[#ff672c] text-white border border-[#ff672c]"
                  : "bg-white text-[#45474d] border border-transparent hover:text-[#121212]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[48px] md:gap-y-[64px] w-full">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.slug}
            className={
              filteredProjects.length % 2 === 1 &&
              idx === filteredProjects.length - 1
                ? "md:col-span-2 md:max-w-[959px] md:mx-auto w-full"
                : ""
            }
          >
            <PortfolioCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
