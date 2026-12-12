import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { AGENCY_FAQS } from "@/data/faq";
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
        <div className="container-page pt-[32px] md:pt-[48px] flex flex-col gap-[16px] max-w-[860px]">
          <p className="text-[16px] font-medium text-[#ff6a00]">Frequently Asked Questions</p>
          <h1 className="font-display font-medium text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-1.4px] text-[#121212]">
            Questions Businesses Ask Startedge
          </h1>
          <p className="text-[17px] leading-[1.65] text-[#45474d]">
            Startedge is a digital agency in Jatrabari, Dhaka, Bangladesh. Website packages
            start at ৳15,000, most websites are completed within 7–14 business days, and we
            also provide SEO, digital marketing, UI/UX design, and website maintenance.
          </p>
        </div>
      </section>
      <FAQAccordion items={AGENCY_FAQS} heading="Agency FAQs" />
      <CTASection />
    </>
  );
}
