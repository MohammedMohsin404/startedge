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
 * Portfolio Details — matched 2026-12-20 to the owner's Figma PNG
 * export (Portfolio_details_page.png, frame 1440px, measured 1:1):
 * #fafafa hero (eyebrow, 2-line H1, subtitle, borderless 4-column
 * meta row), white body, 1320x615 hero media, then a CENTERED
 * 732px narrative column (x354 in frame): Overview / The Challenge
 * / Our Approach / The Solution / The Impact as plain text blocks
 * (32px H2, semibold 16px subhead, 16px body, tight bullets,
 * approach steps as a plain numbered list — no cards), 732x369
 * media panels between blocks, impact metrics as plain black 48px
 * numbers spread across the column with faint dividers (never
 * count-up), Explore header with primary button right and the
 * ContrastAI + Kintsugi gradient cards. Gray boxes in the PNG are
 * media placeholders: existing gradient + white logo panels are
 * kept at the measured sizes. Buttons stay 37px per owner rule
 * (PNG button measures ~45px; superseded).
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

function BlockHeading({ children }: { children: string }) {
  return (
    <h2 className="font-display font-medium text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.64px] text-[#121212]">
      {children}
    </h2>
  );
}

function SubHead({ children }: { children: string }) {
  return (
    <h3 className="text-[16px] font-semibold leading-[1.5] tracking-[-0.032px] text-[#121212]">
      {children}
    </h3>
  );
}

const BODY = "text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]";

export default function ContrastAiCaseStudyPage() {
  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (project) => project.slug === "contrastai" || project.slug === "kintsugi"
  );

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "ContrastAI", path: "/portfolio/contrastai" }]} />

      {/* Hero — #fafafa band, left-aligned, borderless meta row */}
      <section className="bg-[#fafafa] w-full">
        <div className="container-page pt-[48px] md:pt-[80px] pb-[64px] md:pb-[80px] flex flex-col">
          <Reveal className="flex flex-col items-start text-left">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              {CONTRASTAI_CASE_STUDY.title}
            </p>
            <h1 className="mt-[20px] font-display font-medium text-[clamp(2.375rem,5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212] max-w-[920px]">
              {CONTRASTAI_CASE_STUDY.headline}
            </h1>
            <p className="mt-[20px] text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[720px]">
              {CONTRASTAI_CASE_STUDY.summary}
            </p>
          </Reveal>

          <Reveal
            delay={0.06}
            className="mt-[56px] md:mt-[80px] grid grid-cols-2 md:grid-cols-4 gap-[24px]"
          >
            {CONTRASTAI_CASE_STUDY.meta.map((item) => (
              <div key={item.label} className="flex flex-col gap-[4px]">
                <span className="text-[14px] font-medium leading-[1.5] text-[#45474d]">
                  {item.label}
                </span>
                <span className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#121212]">
                  {item.value}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* White body: hero media + centered 732px narrative column */}
      <section className="bg-white w-full">
        <div className="container-page pt-[48px] md:pt-[80px] pb-[64px] md:pb-[80px]">
          <MediaPanel label="ContrastAI corporate website homepage designed by Startedge" large />

          <div className="mx-auto w-full max-w-[732px] mt-[40px] md:mt-[48px] flex flex-col">
            <Reveal className="flex flex-col">
              <BlockHeading>{CONTRASTAI_CASE_STUDY.overview.eyebrow}</BlockHeading>
              <div className="mt-[20px]">
                <SubHead>{CONTRASTAI_CASE_STUDY.overview.heading}</SubHead>
              </div>
              <div className={`mt-[4px] flex flex-col gap-[24px] ${BODY}`}>
                {CONTRASTAI_CASE_STUDY.overview.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-[40px] md:mt-[48px]">
              <MediaPanel label="ContrastAI website design overview" />
            </div>

            <Reveal className="mt-[32px] flex flex-col">
              <BlockHeading>{CONTRASTAI_CASE_STUDY.challenge.eyebrow}</BlockHeading>
              <div className="mt-[20px]">
                <SubHead>{CONTRASTAI_CASE_STUDY.challenge.heading}</SubHead>
              </div>
              <p className={`mt-[4px] ${BODY}`}>{CONTRASTAI_CASE_STUDY.challenge.intro}</p>
              <div className="mt-[24px] flex flex-col">
                <SubHead>{CONTRASTAI_CASE_STUDY.challenge.subLabel}</SubHead>
                <ul className={`mt-[4px] list-disc pl-[20px] flex flex-col ${BODY}`}>
                  {CONTRASTAI_CASE_STUDY.challenge.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-[40px] md:mt-[48px]">
              <MediaPanel label="ContrastAI architecture and discovery" />
            </div>

            <Reveal className="mt-[32px] flex flex-col">
              <BlockHeading>{CONTRASTAI_CASE_STUDY.approach.eyebrow}</BlockHeading>
              <div className="mt-[20px]">
                <SubHead>{CONTRASTAI_CASE_STUDY.approach.heading}</SubHead>
              </div>
              <p className={`mt-[4px] ${BODY}`}>{CONTRASTAI_CASE_STUDY.approach.intro}</p>
              <div className="mt-[24px] flex flex-col gap-[24px]">
                {CONTRASTAI_CASE_STUDY.approach.steps.map((step) => (
                  <div key={step.number} className="flex flex-col">
                    <SubHead>{`${step.number} — ${step.title}`}</SubHead>
                    <p className={BODY}>{step.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-[56px] md:mt-[64px] flex flex-col">
              <BlockHeading>{CONTRASTAI_CASE_STUDY.solution.eyebrow}</BlockHeading>
              <div className="mt-[20px]">
                <SubHead>{CONTRASTAI_CASE_STUDY.solution.heading}</SubHead>
              </div>
              <div className={`mt-[4px] flex flex-col gap-[24px] ${BODY}`}>
                {CONTRASTAI_CASE_STUDY.solution.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-[24px] flex flex-col">
                <SubHead>{CONTRASTAI_CASE_STUDY.solution.subLabel}</SubHead>
                <ul className={`mt-[4px] list-disc pl-[20px] flex flex-col ${BODY}`}>
                  {CONTRASTAI_CASE_STUDY.solution.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-[40px] md:mt-[48px]">
              <MediaPanel label="ContrastAI responsive website interface" />
            </div>

            <Reveal className="mt-[32px] flex flex-col">
              <BlockHeading>{CONTRASTAI_CASE_STUDY.impact.eyebrow}</BlockHeading>
              <div className={`mt-[20px] flex flex-col gap-[24px] ${BODY}`}>
                {CONTRASTAI_CASE_STUDY.impact.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* Plain metrics spread across the column, faint dividers, fixed numbers */}
              <div className="relative mt-[40px] md:mt-[48px] flex items-start justify-between">
                <span aria-hidden="true" className="absolute left-1/3 top-[8px] bottom-[8px] w-px bg-[#f2f2f2] hidden sm:block" />
                <span aria-hidden="true" className="absolute left-2/3 top-[8px] bottom-[8px] w-px bg-[#f2f2f2] hidden sm:block" />
                {CONTRASTAI_CASE_STUDY.impact.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col items-center text-center gap-[8px]">
                    <p className="font-display font-medium tabular-nums text-[36px] md:text-[48px] leading-[1.1] tracking-[-1.2px] text-[#121212]">
                      {metric.value}
                    </p>
                    <p className="text-[14px] font-medium leading-[1.5] text-[#45474d]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Explore another project — header left, primary button right */}
      <section className="bg-white w-full">
        <div className="container-page pb-[64px] md:pb-[80px] flex flex-col gap-[40px] md:gap-[48px]">
          <div className="flex flex-wrap items-center justify-between gap-[20px]">
            <h2 className="font-display font-medium text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {CONTRASTAI_CASE_STUDY.relatedHeading}
            </h2>
            <ButtonLink href="/portfolio" variant="primary" size="md" className="w-fit shrink-0">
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
