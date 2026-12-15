import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { Reveal } from "@/components/ui/Reveal";

/** Uniform aligned grid — same card ratio/height on every card. */
export function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[48px] md:gap-y-[64px] w-full items-stretch">
      {PORTFOLIO_PROJECTS.map((project, idx) => (
        <Reveal key={project.slug} delay={(idx % 2) * 0.08} className="h-full">
          <PortfolioCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}
