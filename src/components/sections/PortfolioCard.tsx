import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/data/portfolio";

/**
 * Client feedback (2026-12-14): no extra color/gradient on portfolio
 * cards — plain gray background, same aspect ratio on every card,
 * slight pop on hover only, description clamped to 2 lines.
 */
export function PortfolioCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="group flex flex-col gap-[24px] w-full h-full">
      <Link
        href={project.href}
        aria-label={`${project.client} — ${project.title}`}
        className="relative w-full aspect-[6/5] rounded-[16px] p-[24px] overflow-hidden flex items-center justify-center bg-[#f2f2f2] transition-transform duration-300 ease-out group-hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a00]"
      >
        <div className="relative z-10 flex items-center justify-center gap-[12px] md:gap-[14px] max-w-[85%] bg-white rounded-[16px] px-[28px] py-[22px]">
          <Image
            src={project.logoMark}
            alt=""
            width={74}
            height={84}
            unoptimized
            className="h-[48px] sm:h-[64px] lg:h-[84px] w-auto object-contain shrink-0"
          />
          <Image
            src={project.logoText}
            alt={project.client}
            width={240}
            height={84}
            unoptimized
            className="h-[48px] sm:h-[64px] lg:h-[84px] w-auto object-contain"
          />
        </div>
      </Link>

      <div className="flex flex-col gap-[8px]">
        <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
          <Link
            href={project.href}
            className="hover:text-[#ff6a00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a00] rounded"
          >
            {project.client}
          </Link>
        </h3>
        <p className="text-[16px] font-medium leading-[1.5] text-[#ff6a00]">
          {project.title}
        </p>
        <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] line-clamp-2 min-h-[48px]">
          {project.description}
        </p>
      </div>
    </article>
  );
}
