import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";

export function HomePortfolioSection() {
  const [first, second, third, fourth, fifth] = PORTFOLIO_PROJECTS;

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

          <ButtonLink href="/portfolio" variant="primary" size="md" className="w-fit shrink-0">
            View our portfolio
          </ButtonLink>
        </Reveal>

        <div className="flex flex-col gap-[48px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[16px] gap-y-[48px] items-start">
            <Reveal>{first && <PortfolioCard project={first} />}</Reveal>
            <Reveal delay={0.08} className="md:pt-[120px]">
              {second && <PortfolioCard project={second} />}
            </Reveal>
          </div>

          {third && (
            <Reveal className="w-full max-w-[959px]">
              <PortfolioCard project={third} />
            </Reveal>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[16px] gap-y-[48px] items-start">
            <Reveal className="md:pt-[80px]">{fourth && <PortfolioCard project={fourth} />}</Reveal>
            <Reveal delay={0.08}>{fifth && <PortfolioCard project={fifth} />}</Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
