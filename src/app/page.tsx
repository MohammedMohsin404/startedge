import type { Metadata } from "next";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeHeroSection } from "@/components/sections/HomeHeroSection";
import { PositioningStatsSection } from "@/components/sections/PositioningStatsSection";
import { HomeServicesSection } from "@/components/sections/HomeServicesSection";
import { HomePortfolioSection } from "@/components/sections/HomePortfolioSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ClientReviewsSection } from "@/components/sections/ClientReviewsSection";
import { StoryCardPair } from "@/components/sections/StorySection";
import { HomeBloodPreviewSection } from "@/components/sections/HomeBloodPreviewSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { AGENCY_POSITIONING, HOME_ABOUT_INTRO } from "@/data/home";
import { AGENCY_FAQS } from "@/data/faq";

export const metadata: Metadata = pageMetadata({
  title: "Startedge — Website Design & Digital Marketing Agency in Dhaka",
  description:
    "Startedge is a digital agency in Jatrabari, Dhaka, Bangladesh. Business websites from ৳15,000 in 7–14 business days, plus e-commerce, UI/UX, SEO, and digital marketing.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(AGENCY_FAQS)} />
      <HomeHeroSection />

      <PositioningStatsSection
        leadPhrase={AGENCY_POSITIONING.leadPhrase}
        restPhrase={AGENCY_POSITIONING.restPhrase}
        stats={AGENCY_POSITIONING.stats}
      />

      <HomeServicesSection />

      <HomePortfolioSection />

      <WhyChooseSection />

      <PricingSection />

      <ClientReviewsSection />

      <section className="bg-white w-full">
        <div className="container-page py-[72px] md:py-[80px] flex flex-col gap-[48px] md:gap-[80px]">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
            <div className="flex flex-col gap-[16px]">
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">
                {HOME_ABOUT_INTRO.eyebrow}
              </p>
              <div className="flex flex-col gap-[20px]">
                <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[578px]">
                  {HOME_ABOUT_INTRO.heading}
                </h2>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[537px]">
                  {HOME_ABOUT_INTRO.subtitle}
                </p>
              </div>
            </div>

            {/* Header button: 45px tall (PNG-measured 2026-12-20, consistent with section buttons), bg/border #ff672c, radius 8, px 16 (cf. Our Portfolio 41:119) */}
            <Link href={HOME_ABOUT_INTRO.ctaHref} className="inline-flex items-center justify-center w-fit shrink-0 h-[37px] px-[12px] py-[8px] gap-[8px] rounded-[8px] bg-[#ff672c] border border-[#ff672c] text-[14px] font-medium leading-[1.5] tracking-[-0.032px] text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#f2581d] hover:border-[#f2581d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] focus-visible:ring-offset-2">
              {HOME_ABOUT_INTRO.ctaLabel}
            </Link>
          </Reveal>

          <StoryCardPair />
        </div>
      </section>

      <HomeBloodPreviewSection />

      <FAQAccordion items={AGENCY_FAQS} />

      <CTASection />
    </>
  );
}
