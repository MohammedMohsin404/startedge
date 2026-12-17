import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/data/portfolio";

/**
 * Client feedback (2026-12-14): no extra color/gradient on portfolio
 * cards — plain gray background, same aspect ratio on every card,
 * slight pop on hover only, description clamped to 2 lines.
 */
export function PortfolioCard({
  project,
  variant = "default",
  wide = false,
}: {
  project: PortfolioProject;
  variant?: "default" | "figma-home" | "figma-page";
  wide?: boolean;
}) {
  if (variant === "figma-home" || variant === "figma-page") {
    /*
     * Homepage "Our Portfolio" — pixel-matched to Figma copy file
     * gYK5c9EutcnptYVANkFr2B, section node 41:119 (1440px frame):
     * image area 652x547 (wide card 959x547), radius 16, padding 24,
     * logo centered at 84px height with no pill, 24px gap to text,
     * title 24px #121212, description 16px #45474d, 8px text gap.
     * Card background is the Figma gradient image from project data.
     */
    return (
      <article className="group flex flex-col gap-[24px] w-full h-full">
        <Link
          href={project.href}
          aria-label={`${project.client} — ${project.title}`}
          className={`relative w-full ${
            wide
              ? "aspect-[652/547] lg:aspect-auto lg:w-[959px] lg:max-w-full lg:h-[547px]"
              : "aspect-[652/547] lg:aspect-auto lg:h-[547px]"
          } rounded-[16px] p-[24px] overflow-hidden flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]`}
        >
          <Image
            src={project.backgroundImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1440px) 50vw, 959px"
            className="object-cover rounded-[16px]"
          />
          <div className="relative z-10 flex items-center justify-center gap-[14px] max-w-[90%]">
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
              className="hover:text-[#ff672c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded"
            >
              {project.title}
            </Link>
          </h3>
          <p
            className={`text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] ${
              variant === "figma-page" ? "max-w-[568px]" : ""
            }`}
          >
            {project.description}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col gap-[24px] w-full h-full">
      <Link
        href={project.href}
        aria-label={`${project.client} — ${project.title}`}
        className="relative w-full aspect-[6/5] rounded-[16px] p-[24px] overflow-hidden flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
      >
        {/* Gradient bg: logo artwork is white — on the previous
            #f2f2f2 + white pill it was invisible. */}
        <Image
          src={project.backgroundImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 648px"
          className="object-cover rounded-[16px]"
        />
        <div className="relative z-10 flex items-center justify-center gap-[12px] md:gap-[14px] max-w-[85%]">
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
            className="hover:text-[#ff672c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] rounded"
          >
            {project.client}
          </Link>
        </h3>
        <p className="text-[16px] font-medium leading-[1.5] text-[#ff672c]">
          {project.title}
        </p>
        <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] line-clamp-2 min-h-[48px]">
          {project.description}
        </p>
      </div>
    </article>
  );
}
