import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/data/portfolio";

interface PortfolioCardProps {
  project: PortfolioProject;
  imageHeightClass?: string;
}

export function PortfolioCard({
  project,
  imageHeightClass = "h-[360px] sm:h-[440px] lg:h-[547px]",
}: PortfolioCardProps) {
  return (
    <article className="group flex flex-col gap-[24px] w-full">
      <Link
        href={project.href}
        aria-label={`${project.client} — ${project.title}`}
        className={`relative w-full ${imageHeightClass} rounded-[16px] p-[24px] overflow-hidden flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a00]`}
      >
        <Image
          src={project.backgroundImage}
          alt={`${project.client} — ${project.title} by Startedge`}
          fill
          sizes="(max-width: 768px) 100vw, 660px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#171717]/45 transition-colors duration-300 group-hover:bg-[#171717]/35"
        />

        <div className="relative z-10 flex items-center justify-center gap-[12px] md:gap-[14px] max-w-[85%] bg-white rounded-[16px] px-[28px] py-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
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
        <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
          {project.description}
        </p>
      </div>
    </article>
  );
}
