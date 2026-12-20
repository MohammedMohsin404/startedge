import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { AGENCY_FAQS } from "@/data/faq";
import { Reveal } from "@/components/ui/Reveal";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQs — Website Cost, Timeline & Services in Bangladesh",
  description:
    "Answers from Startedge, Dhaka: website cost from ৳15,000, 7–14 business day timelines, SEO, maintenance, redesigns, and working with our agency.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(AGENCY_FAQS)} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
      <section className="bg-white w-full">
        <div className="container-page pt-[36px] md:pt-[48px] pb-[8px] flex flex-col gap-[16px]">
          {/* max-w on the Reveal, not container-page: unlayered
              .container-page max-width:1440px beats the utility. */}
          <Reveal className="flex flex-col gap-[16px] max-w-[860px]">
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Frequently Asked Questions</p>
          <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
            Questions Businesses Ask Startedge
          </h1>
          </Reveal>
          <Reveal delay={0.08}>
          <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[720px]">
            Startedge is a digital agency in Jatrabari, Dhaka, Bangladesh. Website packages
            start at ৳15,000, most websites are completed within 7–14 business days, and we
            also provide SEO, digital marketing, UI/UX design, and website maintenance.
          </p>
          </Reveal>
        </div>
      </section>
      <FAQAccordion items={AGENCY_FAQS} heading="Agency FAQs" />
      <CTASection />
    </>
  );
}
