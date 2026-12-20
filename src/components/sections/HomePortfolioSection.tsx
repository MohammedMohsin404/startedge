import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { Reveal } from "@/components/ui/Reveal";

/*
 * Homepage "Our Portfolio" — pixel-matched to Figma copy file
 * gYK5c9EutcnptYVANkFr2B, section node 41:119 (1440x2725 frame):
 * bg #fafafa, padding 80px vertical / 60px horizontal (container-page),
 * 80px gap header -> grid, rows 48px apart, columns 16px apart.
 * Row 1: ContrastAI (top) + Kintsugi (offset 120px down).
 * Row 2: Ollio wide card (image 959x547, text full width).
 * Row 3: Convergence (offset 120px down) + CoreOS (top).
 * Card image 652x547, radius 16 — see PortfolioCard "figma-home".
 * Below lg the stagger is removed and cards stack in Figma order.
 */
export function HomePortfolioSection() {
  const bySlug = Object.fromEntries(PORTFOLIO_PROJECTS.map((p) => [p.slug, p]));
  const contrastai = bySlug["contrastai"];
  const kintsugi = bySlug["kintsugi"];
  const ollio = bySlug["ollio"];
  const convergence = bySlug["convergence"];
  const coreos = bySlug["coreos"];

  return (
    <section className="bg-[#fafafa] w-full">
      <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <div className="flex flex-col gap-[16px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              Our Portfolio
            </p>
            <div className="flex flex-col gap-[20px]">
              <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[623px]">
                Projects That Reflect Our Passion for Quality
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[523px]">
                Explore a selection of websites and digital experiences we&apos;ve crafted for businesses across different industries.
              </p>
            </div>
          </div>

          {/* PNG header button: ~168x45, bg/border #ff672c, radius 8, px 16 */}
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center w-fit shrink-0 h-[37px] px-[12px] py-[8px] gap-[8px] rounded-[8px] bg-[#ff672c] border border-[#ff672c] text-[14px] font-medium leading-[1.5] tracking-[-0.032px] text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] focus-visible:ring-offset-2"
          >
            View our portfolio
          </Link>
        </Reveal>

        <div className="flex flex-col gap-[48px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[16px] gap-y-[48px] items-start">
            <Reveal>
              <PortfolioCard project={contrastai} variant="figma-home" />
            </Reveal>
            <Reveal delay={0.08} className="md:pt-[120px]">
              <PortfolioCard project={kintsugi} variant="figma-home" />
            </Reveal>
          </div>

          <Reveal>
            <PortfolioCard project={ollio} variant="figma-home" wide />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[16px] gap-y-[48px] items-start">
            <Reveal className="md:pt-[120px] order-2 md:order-1">
              <PortfolioCard project={convergence} variant="figma-home" />
            </Reveal>
            <Reveal delay={0.08} className="order-1 md:order-2">
              <PortfolioCard project={coreos} variant="figma-home" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
