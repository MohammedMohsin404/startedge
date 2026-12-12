import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";

export function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[48px] md:gap-y-[64px] w-full">
      {PORTFOLIO_PROJECTS.map((project, idx) => (
        <div
          key={project.slug}
          className={
            PORTFOLIO_PROJECTS.length % 2 === 1 &&
            idx === PORTFOLIO_PROJECTS.length - 1
              ? "md:col-span-2 md:max-w-[959px] md:mx-auto w-full"
              : ""
          }
        >
          <PortfolioCard project={project} />
        </div>
      ))}
    </div>
  );
}
