import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { PricingSection } from "@/components/sections/PricingSection";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import type { FAQItem } from "@/data/faq";
import { SITE_CONFIG } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Website Pricing in Bangladesh — Packages from ৳15,000",
  description:
    "Startedge website pricing in Bangladesh: Basic ৳15,000 and Professional ৳35,000, most websites in 7–14 business days. SEO, marketing, and maintenance quoted by scope.",
  path: "/pricing",
});

const PRICING_FAQS: FAQItem[] = [
  { id: "website-cost", question: "How much does a website cost?", answer: "At Startedge, the Basic package is ৳15,000 (up to 5 pages) and the Professional package is ৳35,000 (up to 10 pages with CMS). Most websites are completed within 7–14 business days." },
  { id: "timeline", question: "How long will my website take?", answer: "Most websites are completed within 7–14 business days, depending on size, features, and content readiness." },
  { id: "seo-included", question: "Is SEO included in the packages?", answer: "Basic includes basic SEO setup and Professional includes on-page SEO. Ongoing SEO campaigns are quoted separately after an audit." },
  { id: "custom", question: "What if I need e-commerce or custom features?", answer: "E-commerce, booking, payments, and custom features are quoted after a short scoping discussion so the price matches the actual work." },
  { id: "more-pages", question: "What if I need more pages later?", answer: "Your website can grow after launch. Additional pages and features are quoted before work starts, and maintenance plans can cover regular updates." },
  { id: "support", question: "How much support is included?", answer: "Basic includes 1 month of support and Professional includes 3 months. Ongoing website maintenance is available after that." },
];

const OTHER_SERVICES = [
  { name: "E-commerce Website Development", href: "/services/ecommerce-website-development", price: "Custom quote", note: "Based on products, payments, and courier needs" },
  { name: "SEO Services", href: "/services/seo-services", price: "Quoted after audit", note: "Technical, local, and content SEO with monthly reporting" },
  { name: "Digital Marketing", href: "/services/digital-marketing", price: "Custom quote", note: "Channels, content, and campaigns planned around your goals" },
  { name: "UI/UX Design", href: "/services/ui-ux-design", price: "Quoted by scope", note: "Based on screens and product complexity" },
  { name: "Website Maintenance", href: "/services/website-maintenance", price: "Monthly care plan", note: "Updates, backups, security, and content changes" },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(PRICING_FAQS)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Startedge Website Packages",
          itemListElement: [
            { "@type": "Offer", position: 1, name: "Basic Website Package", price: "15000", priceCurrency: "BDT", url: `${SITE_CONFIG.url}/pricing` },
            { "@type": "Offer", position: 2, name: "Professional Website Package", price: "35000", priceCurrency: "BDT", url: `${SITE_CONFIG.url}/pricing` },
          ],
        }}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]} />
      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col items-start text-left gap-[16px]">
          <Reveal className="flex flex-col items-start gap-[16px] max-w-[877px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Pricing in Bangladesh</p>
            <h1 className="font-display font-medium text-[clamp(2.375rem,4.5vw,4rem)] leading-[1.1] tracking-[-1.6px] text-[#121212]">
              Website Packages from ৳15,000
            </h1>
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[628px]">
              Startedge website packages start at ৳15,000 for Basic (up to 5 pages) and ৳35,000
              for Professional (up to 10 pages with CMS). Most websites are completed within
              7–14 business days. No hidden pricing games — scope and price are confirmed in
              writing before work begins.
            </p>
          </Reveal>
        </div>
      </section>

      <PricingSection />

      <section className="bg-[#fafafa] w-full">
        <div className="container-page py-[64px] md:py-[80px] flex flex-col gap-[36px]">
          <Reveal className="flex flex-col gap-[14px] max-w-[680px]">
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c]">Other services</p>
            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]">
              Honest pricing for every service
            </h2>
            <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
              Some services cannot be priced responsibly without understanding your business.
              For those, we scope first and quote in writing — instead of publishing a low
              number that grows later.
            </p>
          </Reveal>
          {/* Other-services pricing as consistent equal cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] items-stretch">
            {OTHER_SERVICES.map((service, idx) => (
              <Reveal key={service.href} delay={(idx % 3) * 0.05} className="h-full">
                <Link
                  href={service.href}
                  className="group bg-white border border-[#f2f2f2] rounded-[16px] p-[24px] h-full flex flex-col gap-[12px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:shadow-[0_12px_32px_rgba(18,18,18,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                >
                  <span className="font-display font-medium text-[20px] leading-[1.2] text-[#121212] group-hover:text-[#ff672c] transition-colors">
                    {service.name}
                  </span>
                  <span className="inline-flex w-fit items-center px-[12px] py-[6px] rounded-[8px] bg-[#f2f2f2] text-[14px] font-medium text-[#121212]">
                    {service.price}
                  </span>
                  <span className="text-[16px] leading-[1.5] text-[#45474d] min-h-[48px]">
                    {service.note}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="bg-white border border-[#f2f2f2] rounded-[16px] p-[28px] md:p-[36px] flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
            <div className="flex flex-col gap-[10px] max-w-[700px]">
              <h2 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#121212]">
                Not sure which package fits?
              </h2>
              <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d]">
                Tell us about your business and goals. We will recommend the smallest package
                that does the job — and explain the trade-offs in plain language.
              </p>
            </div>
            <ButtonLink href="/contact" variant="primary" size="lg" className="shrink-0">
              Get free consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <FAQAccordion items={PRICING_FAQS} heading="Pricing FAQs" />
      <CTASection />
    </>
  );
}
