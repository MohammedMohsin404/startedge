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

export default function ContrastAiCaseStudyPage() {
  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (project) => project.slug === "kintsugi" || project.slug === "ollio"
  );

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "ContrastAI", path: "/portfolio/contrastai" }]} />
      <section className="bg-white w-full">
        <div className="container-page pt-[48px] md:pt-[64px] pb-[48px] md:pb-[72px] flex flex-col gap-[48px]">
          <Reveal className="flex flex-col gap-[24px] max-w-[820px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff6a00]">
              {CONTRASTAI_CASE_STUDY.title}
            </p>
            <h1 className="font-display font-medium text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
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
                <span className="text-[14px] font-medium text-[#5e626d]">
                  {item.label}
                </span>
                <span className="font-display font-medium text-[20px] leading-[1.2] tracking-[-0.2px] text-[#121212]">
                  {item.value}
                </span>
              </div>
            ))}
          </Reveal>

          <figure className="relative w-full h-[260px] sm:h-[420px] lg:h-[615px] rounded-[24px] overflow-hidden">
            <Image src="/images/portfolio-contrastai-bg.png" alt="ContrastAI corporate website homepage designed by Startedge" fill priority sizes="(max-width: 1440px) 100vw, 1360px" className="object-cover" />
          </figure>
        </div>
      </section>

      <section className="bg-white w-full pb-[80px] md:pb-[100px]">
        <div className="container-page flex justify-center">
          <div className="w-full max-w-[732px] flex flex-col gap-[56px] md:gap-[72px]">
            <Reveal className="flex flex-col gap-[20px]">
              <p className="text-[16px] font-medium text-[#ff6a00]">
                {CONTRASTAI_CASE_STUDY.overview.eyebrow}
              </p>
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.8px] text-[#121212]">
                {CONTRASTAI_CASE_STUDY.overview.heading}
              </h2>
              <div className="flex flex-col gap-[16px] text-[16px] leading-[1.6] text-[#45474d]">
                {CONTRASTAI_CASE_STUDY.overview.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal className="flex flex-col gap-[20px]">
              <p className="text-[16px] font-medium text-[#ff6a00]">
                {CONTRASTAI_CASE_STUDY.challenge.eyebrow}
              </p>
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.8px] text-[#121212]">
                {CONTRASTAI_CASE_STUDY.challenge.heading}
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#45474d]">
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

            <figure className="relative w-full h-[220px] sm:h-[320px] md:h-[369px] rounded-[16px] overflow-hidden">
              <Image src="/images/portfolio-contrastai-bg.png" alt="ContrastAI Architecture & Discovery" fill sizes="(max-width: 800px) 100vw, 732px" className="object-cover" />
            </figure>

            <Reveal className="flex flex-col gap-[24px]">
              <div className="flex flex-col gap-[16px]">
                <p className="text-[16px] font-medium text-[#ff6a00]">
                  {CONTRASTAI_CASE_STUDY.approach.eyebrow}
                </p>
                <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.8px] text-[#121212]">
                  {CONTRASTAI_CASE_STUDY.approach.heading}
                </h2>
                <p className="text-[16px] leading-[1.6] text-[#45474d]">
                  {CONTRASTAI_CASE_STUDY.approach.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                {CONTRASTAI_CASE_STUDY.approach.steps.map((step) => (
                  <div
                    key={step.number}
                    className="bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[20px] flex flex-col gap-[8px]"
                  >
                    <p className="font-display font-medium text-[20px] text-[#121212]">
                      {step.number} — {step.title}
                    </p>
                    <p className="text-[16px] leading-[1.5] text-[#45474d]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="flex flex-col gap-[20px]">
              <p className="text-[16px] font-medium text-[#ff6a00]">
                {CONTRASTAI_CASE_STUDY.solution.eyebrow}
              </p>
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.8px] text-[#121212]">
                {CONTRASTAI_CASE_STUDY.solution.heading}
              </h2>
              <div className="flex flex-col gap-[16px] text-[16px] leading-[1.6] text-[#45474d]">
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

            <div className="flex flex-col gap-[24px]">
              <figure className="relative w-full h-[220px] sm:h-[320px] md:h-[369px] rounded-[16px] overflow-hidden">
                <Image src="/images/portfolio-contrastai-bg.png" alt="ContrastAI responsive website interface — desktop view" fill sizes="(max-width: 800px) 100vw, 732px" className="object-cover" />
              </figure>
              <figure className="relative w-full h-[220px] sm:h-[320px] md:h-[369px] rounded-[16px] overflow-hidden">
                <Image src="/images/portfolio-contrastai-bg.png" alt="ContrastAI responsive website interface — mobile view" fill sizes="(max-width: 800px) 100vw, 732px" className="object-cover" />
              </figure>
            </div>

            <Reveal className="flex flex-col gap-[24px]">
              <p className="text-[16px] font-medium text-[#ff6a00]">
                {CONTRASTAI_CASE_STUDY.impact.eyebrow}
              </p>
              <div className="flex flex-col gap-[16px] text-[16px] leading-[1.6] text-[#45474d]">
                {CONTRASTAI_CASE_STUDY.impact.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px] pt-[12px]">
                {CONTRASTAI_CASE_STUDY.impact.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-[#fafafa] border border-[#f2f2f2] rounded-[16px] p-[24px] flex flex-col gap-[8px]"
                  >
                    <p className="font-display font-medium tabular-nums text-[40px] md:text-[48px] leading-[1.1] tracking-[-1.2px] text-[#ff6a00]">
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
        </div>
      </section>

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[20px]">
            <h2 className="font-display font-medium text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              {CONTRASTAI_CASE_STUDY.relatedHeading}
            </h2>
            <ButtonLink href="/portfolio" variant="primary" size="md" className="w-fit">
              {CONTRASTAI_CASE_STUDY.relatedCtaLabel}
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {relatedProjects.map((project) => (
              <PortfolioCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
