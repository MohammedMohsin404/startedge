import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { CONTRASTAI_CASE_STUDY, PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "ContrastAI Case Study — Corporate Business Website",
  description:
    "How Startedge designed and built a modern, responsive corporate website for ContrastAI with clear information architecture and performance-focused development.",
  path: "/portfolio/contrastai",
  image: "/images/portfolio-contrastai-bg.png",
});

/**
 * Portfolio Details layout (user correction 2026-12-18, Figma frame
 * 258:630 — re-verify when MCP quota resets): left-aligned
 * throughout, py-80 sections alternating white / #fafafa, narrative
 * column 732px (design-spec case-study column) flush with the
 * container's left edge, media panels radius 16 at the spec
 * placeholder heights (615px hero, 369px gallery) on desktop.
 * Panels use the ContrastAI gradient background (same as the
 * portfolio-page card the user approved): the logo artwork is
 * white, so the previous white pill on #f2f2f2 rendered it
 * invisible. Spec placeholder fill is #c5c5c5 (258:661) pending
 * real screenshots — flagged for re-verification.
 */
function MediaPanel({ label, large = false }: { label: string; large?: boolean }) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={`relative w-full rounded-[16px] overflow-hidden flex items-center justify-center ${
        large ? "h-[280px] sm:h-[420px] lg:h-[615px]" : "h-[240px] sm:h-[369px]"
      }`}
    >
      <Image
        src="/images/portfolio-contrastai-bg.png"
        alt=""
        fill
        sizes="(max-width: 1440px) 100vw, 1320px"
        className="object-cover"
      />
      <div className="relative z-10 flex items-center justify-center gap-[12px] md:gap-[14px] max-w-[85%]">
        <Image
          src="/icons/portfolio-contrastai-mark.svg"
          alt=""
          width={74}
          height={84}
          unoptimized
          className={`${large ? "h-[56px] sm:h-[72px] lg:h-[84px]" : "h-[48px] sm:h-[64px]"} w-auto object-contain shrink-0`}
        />
        <Image
          src="/icons/portfolio-contrastai-text.svg"
          alt="ContrastAI"
          width={240}
          height={84}
          unoptimized
          className={`${large ? "h-[56px] sm:h-[72px] lg:h-[84px]" : "h-[48px] sm:h-[64px]"} w-auto object-contain`}
        />
      </div>
    </figure>
  );
}

function SectionHeading({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <div className="flex flex-col gap-[16px]">
      <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">{eyebrow}</p>
      <h2 className="font-display font-medium text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
        {heading}
      </h2>
    </div>
  );
}

export default function ContrastAiCaseStudyPage() {
  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (project) => project.slug === "kintsugi" || project.slug === "ollio"
  );

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "ContrastAI", path: "/portfolio/contrastai" }]} />

      {/* Hero — left-aligned */}
      <section className="bg-white w-full">
        <div className="container-page pt-[32px] md:pt-[48px] pb-[64px] md:pb-[80px] flex flex-col gap-[48px]">
          <Reveal className="flex flex-col items-start text-left gap-[24px] max-w-[732px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {CONTRASTAI_CASE_STUDY.title}
            </p>
            <h1 className="font-display font-medium text-[clamp(2.375rem,5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
              {CONTRASTAI_CASE_STUDY.headline}
            </h1>
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[660px]">
              {CONTRASTAI_CASE_STUDY.summary}
            </p>
          </Reveal>

          <Reveal
            delay={0.06}
            className="grid grid-cols-2 md:grid-cols-4 gap-[24px] py-[24px] border-y border-[#e7ebed]"
          >
            {CONTRASTAI_CASE_STUDY.meta.map((item) => (
              <div key={item.label} className="flex flex-col gap-[6px]">
                <span className="text-[14px] font-medium text-[#45474d]">
                  {item.label}
                </span>
                <span className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.2px] text-[#121212]">
                  {item.value}
                </span>
              </div>
            ))}
          </Reveal>

          <MediaPanel label="ContrastAI corporate website homepage designed by Startedge" large />
        </div>
      </section>

      {/* Overview + Challenge — #fafafa, left-aligned 732px column */}
      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <div className="w-full max-w-[732px] flex flex-col gap-[56px] md:gap-[72px]">
            <Reveal className="flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow={CONTRASTAI_CASE_STUDY.overview.eyebrow}
                heading={CONTRASTAI_CASE_STUDY.overview.heading}
              />
              <div className="flex flex-col gap-[16px] text-[16px] leading-[1.5] text-[#45474d]">
                {CONTRASTAI_CASE_STUDY.overview.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal className="flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow={CONTRASTAI_CASE_STUDY.challenge.eyebrow}
                heading={CONTRASTAI_CASE_STUDY.challenge.heading}
              />
              <p className="text-[16px] leading-[1.5] text-[#45474d]">
                {CONTRASTAI_CASE_STUDY.challenge.intro}
              </p>
              <div className="pt-[8px] flex flex-col gap-[12px]">
                <h3 className="font-display font-medium text-[20px] text-[#121212]">
                  {CONTRASTAI_CASE_STUDY.challenge.subLabel}
                </h3>
                <ul className="list-disc pl-[20px] flex flex-col gap-[8px] text-[16px] leading-[1.5] text-[#45474d]">
                  {CONTRASTAI_CASE_STUDY.challenge.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <MediaPanel label="ContrastAI architecture and discovery" />
          </div>
        </div>
      </section>

      {/* Approach + Solution — white, same left-aligned pattern */}
      <section className="bg-white w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <div className="w-full max-w-[732px] flex flex-col gap-[56px] md:gap-[72px]">
            <Reveal className="flex flex-col gap-[24px]">
              <div className="flex flex-col gap-[16px]">
                <SectionHeading
                  eyebrow={CONTRASTAI_CASE_STUDY.approach.eyebrow}
                  heading={CONTRASTAI_CASE_STUDY.approach.heading}
                />
                <p className="text-[16px] leading-[1.5] text-[#45474d]">
                  {CONTRASTAI_CASE_STUDY.approach.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] items-stretch">
                {CONTRASTAI_CASE_STUDY.approach.steps.map((step) => (
                  <div
                    key={step.number}
                    className="bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex flex-col gap-[8px] transition-transform duration-300 ease-out hover:-translate-y-[4px]"
                  >
                    <p className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
                      <span className="text-[#ff672c]">{step.number}</span> — {step.title}
                    </p>
                    <p className="text-[16px] leading-[1.5] text-[#45474d]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow={CONTRASTAI_CASE_STUDY.solution.eyebrow}
                heading={CONTRASTAI_CASE_STUDY.solution.heading}
              />
              <div className="flex flex-col gap-[16px] text-[16px] leading-[1.5] text-[#45474d]">
                {CONTRASTAI_CASE_STUDY.solution.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="pt-[8px] flex flex-col gap-[12px]">
                <h3 className="font-display font-medium text-[20px] text-[#121212]">
                  {CONTRASTAI_CASE_STUDY.solution.subLabel}
                </h3>
                <ul className="list-disc pl-[20px] flex flex-col gap-[8px] text-[16px] leading-[1.5] text-[#45474d]">
                  {CONTRASTAI_CASE_STUDY.solution.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
              <MediaPanel label="ContrastAI responsive website interface — desktop view" />
              <MediaPanel label="ContrastAI responsive website interface — mobile view" />
            </div>
          </div>
        </div>
      </section>

      {/* Impact — small eyebrow, title, three white metric cards on #fafafa, fixed numbers */}
      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px]">
          <Reveal className="w-full max-w-[732px] flex flex-col gap-[24px]">
            <SectionHeading
              eyebrow={CONTRASTAI_CASE_STUDY.impact.eyebrow}
              heading={CONTRASTAI_CASE_STUDY.impact.heading}
            />
            <div className="flex flex-col gap-[16px] text-[16px] leading-[1.5] text-[#45474d]">
              {CONTRASTAI_CASE_STUDY.impact.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px] pt-[12px] items-stretch">
              {CONTRASTAI_CASE_STUDY.impact.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex flex-col gap-[8px] transition-transform duration-300 ease-out hover:-translate-y-[4px]"
                >
                  <p className="font-display font-medium tabular-nums text-[40px] md:text-[48px] leading-[1.1] tracking-[-1.2px] text-[#ff672c]">
                    {metric.value}
                  </p>
                  <p className="text-[16px] font-medium text-[#121212]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col gap-[48px]">
          <div className="flex flex-col items-start gap-[20px]">
            <h2 className="font-display font-medium text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {CONTRASTAI_CASE_STUDY.relatedHeading}
            </h2>
            <ButtonLink href="/portfolio" variant="outline" size="md" className="w-fit">
              {CONTRASTAI_CASE_STUDY.relatedCtaLabel}
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[48px] items-stretch">
            {relatedProjects.map((project) => (
              <Reveal key={project.slug} className="h-full">
                <PortfolioCard project={project} variant="figma-page" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
