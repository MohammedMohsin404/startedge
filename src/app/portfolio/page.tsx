import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { AGENCY_FAQS } from "@/data/faq";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore websites, UI/UX design, digital marketing, and SEO case studies crafted by Startedge across industries.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-[#fafafa] w-full">
        <div className="container-page pt-[48px] md:pt-[64px] pb-[72px] md:pb-[96px] flex flex-col items-center gap-[48px] md:gap-[64px]">
          <Reveal className="flex flex-col items-center text-center gap-[16px] max-w-[660px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
              Our Portfolio
            </p>
            <div className="flex flex-col items-center gap-[20px]">
              <h1 className="font-display font-medium text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.1] tracking-[-1.4px] text-[#121212]">
                Projects That Reflect Our Passion for Quality
              </h1>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[523px]">
                Explore a selection of websites and digital experiences we&apos;ve crafted for businesses across different industries.
              </p>
            </div>
          </Reveal>

          <PortfolioGrid />
        </div>
      </section>

      <FAQAccordion items={AGENCY_FAQS} />

      <CTASection />
    </>
  );
}
